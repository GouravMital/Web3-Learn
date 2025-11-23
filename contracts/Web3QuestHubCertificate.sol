// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title Web3QuestHubCertificate
 * @dev A smart contract for issuing and verifying certificates on the blockchain
 */
contract Web3QuestHubCertificate {
    
    struct Certificate {
        string certificateId;
        string recipientName;
        string courseName;
        uint256 completionDate;
        uint256 expiryDate;
        string ipfsHash;
        bool isValid;
        address issuer;
    }
    
    struct Issuer {
        bool isActive;
        string name;
        uint256 issuedCount;
    }
    
    // State variables
    address public owner;
    mapping(string => Certificate) public certificates;
    mapping(address => Issuer) public authorizedIssuers;
    mapping(address => bool) public hasCertificate;
    
    // Events
    event CertificateIssued(
        string indexed certificateId,
        address indexed recipient,
        string courseName,
        uint256 completionDate
    );
    
    event CertificateRevoked(string indexed certificateId, address indexed revoker);
    event IssuerAuthorized(address indexed issuer, string name);
    event IssuerRevoked(address indexed issuer);
    
    // Modifiers
    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can perform this action");
        _;
    }
    
    modifier onlyAuthorizedIssuer() {
        require(authorizedIssuers[msg.sender].isActive, "Only authorized issuers can issue certificates");
        _;
    }
    
    modifier certificateExists(string memory certificateId) {
        require(bytes(certificates[certificateId].certificateId).length > 0, "Certificate does not exist");
        _;
    }
    
    constructor() {
        owner = msg.sender;
    }
    
    /**
     * @dev Authorize an issuer to issue certificates
     * @param issuer Address of the issuer to authorize
     * @param name Name of the issuing organization
     */
    function authorizeIssuer(address issuer, string memory name) external onlyOwner {
        require(issuer != address(0), "Invalid issuer address");
        require(bytes(name).length > 0, "Issuer name cannot be empty");
        
        authorizedIssuers[issuer] = Issuer({
            isActive: true,
            name: name,
            issuedCount: 0
        });
        
        emit IssuerAuthorized(issuer, name);
    }
    
    /**
     * @dev Revoke an issuer's authorization
     * @param issuer Address of the issuer to revoke
     */
    function revokeIssuer(address issuer) external onlyOwner {
        require(authorizedIssuers[issuer].isActive, "Issuer is not authorized");
        
        authorizedIssuers[issuer].isActive = false;
        
        emit IssuerRevoked(issuer);
    }
    
    /**
     * @dev Issue a new certificate
     * @param certificateId Unique identifier for the certificate
     * @param recipientName Name of the certificate recipient
     * @param courseName Name of the completed course
     * @param completionDate Timestamp when the course was completed
     * @param expiryDate Timestamp when the certificate expires (0 for no expiry)
     * @param ipfsHash IPFS hash of the certificate document
     * @param recipient Address of the certificate recipient
     */
    function issueCertificate(
        string memory certificateId,
        string memory recipientName,
        string memory courseName,
        uint256 completionDate,
        uint256 expiryDate,
        string memory ipfsHash,
        address recipient
    ) external onlyAuthorizedIssuer {
        require(bytes(certificateId).length > 0, "Certificate ID cannot be empty");
        require(bytes(recipientName).length > 0, "Recipient name cannot be empty");
        require(bytes(courseName).length > 0, "Course name cannot be empty");
        require(completionDate > 0, "Completion date must be valid");
        require(recipient != address(0), "Invalid recipient address");
        require(bytes(certificates[certificateId].certificateId).length == 0, "Certificate ID already exists");
        
        certificates[certificateId] = Certificate({
            certificateId: certificateId,
            recipientName: recipientName,
            courseName: courseName,
            completionDate: completionDate,
            expiryDate: expiryDate,
            ipfsHash: ipfsHash,
            isValid: true,
            issuer: msg.sender
        });
        
        hasCertificate[recipient] = true;
        authorizedIssuers[msg.sender].issuedCount++;
        
        emit CertificateIssued(certificateId, recipient, courseName, completionDate);
    }
    
    /**
     * @dev Revoke a certificate
     * @param certificateId ID of the certificate to revoke
     */
    function revokeCertificate(string memory certificateId) external certificateExists(certificateId) {
        Certificate storage cert = certificates[certificateId];
        
        require(cert.isValid, "Certificate is already revoked");
        require(msg.sender == owner || msg.sender == cert.issuer, "Only owner or issuer can revoke");
        
        cert.isValid = false;
        
        emit CertificateRevoked(certificateId, msg.sender);
    }
    
    /**
     * @dev Verify a certificate
     * @param certificateId ID of the certificate to verify
     * @return isValid Whether the certificate is valid
     * @return recipientName Name of the recipient
     * @return courseName Name of the course
     * @return completionDate Completion timestamp
     * @return issuer Address of the issuer
     */
    function verifyCertificate(string memory certificateId) 
        external 
        view 
        certificateExists(certificateId) 
        returns (bool isValid, string memory recipientName, string memory courseName, uint256 completionDate, address issuer) 
    {
        Certificate memory cert = certificates[certificateId];
        
        // Check if certificate has expired
        bool isExpired = cert.expiryDate > 0 && block.timestamp > cert.expiryDate;
        
        return (
            cert.isValid && !isExpired,
            cert.recipientName,
            cert.courseName,
            cert.completionDate,
            cert.issuer
        );
    }
    
    /**
     * @dev Get certificate details
     * @param certificateId ID of the certificate
     * @return All certificate details
     */
    function getCertificateDetails(string memory certificateId) 
        external 
        view 
        certificateExists(certificateId) 
        returns (Certificate memory) 
    {
        return certificates[certificateId];
    }
    
    /**
     * @dev Check if an address has any certificates
     * @param recipient Address to check
     * @return Whether the address has certificates
     */
    function hasValidCertificate(address recipient) external view returns (bool) {
        return hasCertificate[recipient];
    }
    
    /**
     * @dev Get issuer details
     * @param issuer Address of the issuer
     * @return Issuer details
     */
    function getIssuerDetails(address issuer) external view returns (Issuer memory) {
        return authorizedIssuers[issuer];
    }
    
    /**
     * @dev Transfer contract ownership
     * @param newOwner Address of the new owner
     */
    function transferOwnership(address newOwner) external onlyOwner {
        require(newOwner != address(0), "New owner cannot be zero address");
        owner = newOwner;
    }
}