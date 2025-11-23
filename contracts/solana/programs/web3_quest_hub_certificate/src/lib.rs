use anchor_lang::prelude::*;
use anchor_lang::solana_program::hash::{hash, Hash};

declare_id!("Cert1f1cateHub111111111111111111111111111111111");

#[program]
pub mod web3_quest_hub_certificate {
    use super::*;

    /// Initialize the certificate program
    pub fn initialize(ctx: Context<Initialize>) -> Result<()> {
        let certificate_program = &mut ctx.accounts.certificate_program;
        certificate_program.admin = *ctx.accounts.admin.key;
        certificate_program.total_certificates = 0;
        certificate_program.authorized_issuers = 0;
        Ok(())
    }

    /// Add an authorized issuer
    pub fn add_issuer(
        ctx: Context<AddIssuer>,
        issuer_key: Pubkey,
        name: String,
    ) -> Result<()> {
        require!(name.len() <= 100, ErrorCode::NameTooLong);
        
        let issuer = &mut ctx.accounts.issuer;
        issuer.is_active = true;
        issuer.name = name;
        issuer.issued_count = 0;
        issuer.authority = issuer_key;
        
        let program = &mut ctx.accounts.certificate_program;
        program.authorized_issuers += 1;
        
        emit!(IssuerAuthorized {
            issuer: issuer_key,
            name: issuer.name.clone(),
        });
        
        Ok(())
    }

    /// Issue a new certificate
    pub fn issue_certificate(
        ctx: Context<IssueCertificate>,
        certificate_id: String,
        recipient_name: String,
        course_name: String,
        completion_timestamp: i64,
        expiry_timestamp: Option<i64>,
        metadata_uri: String,
    ) -> Result<()> {
        require!(certificate_id.len() <= 64, ErrorCode::IdTooLong);
        require!(recipient_name.len() <= 100, ErrorCode::NameTooLong);
        require!(course_name.len() <= 200, ErrorCode::CourseNameTooLong);
        require!(metadata_uri.len() <= 200, ErrorCode::UriTooLong);
        
        let certificate = &mut ctx.accounts.certificate;
        let clock = Clock::get()?;
        
        certificate.certificate_id = certificate_id.clone();
        certificate.recipient = *ctx.accounts.recipient.key;
        certificate.recipient_name = recipient_name;
        certificate.course_name = course_name;
        certificate.completion_date = completion_timestamp;
        certificate.expiry_date = expiry_timestamp;
        certificate.metadata_uri = metadata_uri;
        certificate.is_valid = true;
        certificate.issued_at = clock.unix_timestamp;
        certificate.issuer = *ctx.accounts.issuer_authority.key;
        
        let issuer_account = &mut ctx.accounts.issuer;
        issuer_account.issued_count += 1;
        
        let program = &mut ctx.accounts.certificate_program;
        program.total_certificates += 1;
        
        emit!(CertificateIssued {
            certificate_id: certificate_id.clone(),
            recipient: *ctx.accounts.recipient.key,
            course_name: course_name.clone(),
            completion_date: completion_timestamp,
        });
        
        Ok(())
    }

    /// Revoke a certificate
    pub fn revoke_certificate(ctx: Context<RevokeCertificate>) -> Result<()> {
        let certificate = &mut ctx.accounts.certificate;
        require!(certificate.is_valid, ErrorCode::CertificateAlreadyRevoked);
        
        certificate.is_valid = false;
        certificate.revoked_at = Some(Clock::get()?.unix_timestamp);
        
        emit!(CertificateRevoked {
            certificate_id: certificate.certificate_id.clone(),
            revoker: *ctx.accounts.authority.key,
        });
        
        Ok(())
    }

    /// Verify a certificate
    pub fn verify_certificate(ctx: Context<VerifyCertificate>) -> Result<CertificateVerification> {
        let certificate = &ctx.accounts.certificate;
        let clock = Clock::get()?;
        
        let is_expired = if let Some(expiry) = certificate.expiry_date {
            clock.unix_timestamp > expiry
        } else {
            false
        };
        
        let is_valid = certificate.is_valid && !is_expired;
        
        Ok(CertificateVerification {
            is_valid,
            recipient_name: certificate.recipient_name.clone(),
            course_name: certificate.course_name.clone(),
            completion_date: certificate.completion_date,
            issuer: certificate.issuer,
        })
    }
}

#[derive(Accounts)]
pub struct Initialize<'info> {
    #[account(init, payer = admin, space = 8 + 32 + 8 + 8)]
    pub certificate_program: Account<'info, CertificateProgram>,
    #[account(mut)]
    pub admin: Signer<'info>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct AddIssuer<'info> {
    #[account(mut)]
    pub certificate_program: Account<'info, CertificateProgram>,
    #[account(init, payer = admin, space = 8 + 1 + 100 + 8 + 32)]
    pub issuer: Account<'info, Issuer>,
    #[account(mut)]
    pub admin: Signer<'info>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct IssueCertificate<'info> {
    #[account(mut)]
    pub certificate_program: Account<'info, CertificateProgram>,
    #[account(mut, has_one = authority)]
    pub issuer: Account<'info, Issuer>,
    #[account(init, payer = issuer_authority, space = 8 + 64 + 32 + 100 + 200 + 8 + 9 + 200 + 8 + 1 + 8 + 32)]
    pub certificate: Account<'info, Certificate>,
    /// CHECK: This is the recipient's account
    #[account(mut)]
    pub recipient: UncheckedAccount<'info>,
    #[account(mut)]
    pub issuer_authority: Signer<'info>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct RevokeCertificate<'info> {
    #[account(mut)]
    pub certificate: Account<'info, Certificate>,
    #[account(mut)]
    pub issuer: Account<'info, Issuer>,
    pub authority: Signer<'info>,
}

#[derive(Accounts)]
pub struct VerifyCertificate<'info> {
    pub certificate: Account<'info, Certificate>,
}

#[account]
pub struct CertificateProgram {
    pub admin: Pubkey,
    pub total_certificates: u64,
    pub authorized_issuers: u64,
}

#[account]
pub struct Issuer {
    pub is_active: bool,
    pub name: String,
    pub issued_count: u64,
    pub authority: Pubkey,
}

#[account]
pub struct Certificate {
    pub certificate_id: String,
    pub recipient: Pubkey,
    pub recipient_name: String,
    pub course_name: String,
    pub completion_date: i64,
    pub expiry_date: Option<i64>,
    pub metadata_uri: String,
    pub is_valid: bool,
    pub issued_at: i64,
    pub revoked_at: Option<i64>,
    pub issuer: Pubkey,
}

#[event]
pub struct CertificateIssued {
    pub certificate_id: String,
    pub recipient: Pubkey,
    pub course_name: String,
    pub completion_date: i64,
}

#[event]
pub struct CertificateRevoked {
    pub certificate_id: String,
    pub revoker: Pubkey,
}

#[event]
pub struct IssuerAuthorized {
    pub issuer: Pubkey,
    pub name: String,
}

#[derive(AnchorSerialize, AnchorDeserialize)]
pub struct CertificateVerification {
    pub is_valid: bool,
    pub recipient_name: String,
    pub course_name: String,
    pub completion_date: i64,
    pub issuer: Pubkey,
}

#[error_code]
pub enum ErrorCode {
    #[msg("Certificate ID too long")]
    IdTooLong,
    #[msg("Name too long")]
    NameTooLong,
    #[msg("Course name too long")]
    CourseNameTooLong,
    #[msg("Metadata URI too long")]
    UriTooLong,
    #[msg("Certificate already revoked")]
    CertificateAlreadyRevoked,
}