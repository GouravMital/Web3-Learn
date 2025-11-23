import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { toast } from 'sonner';
import { Upload, CheckCircle, XCircle, Eye, Download, Share2, QrCode, FileCheck } from 'lucide-react';

interface VerificationResult {
  isValid: boolean;
  certificateId: string;
  studentName: string;
  courseName: string;
  blockchain: string;
  transactionHash: string;
  steganographicMessage: string;
  verificationDate: string;
  confidence: number;
}

export default function CertificateVerifier() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState<VerificationResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) { // 10MB limit
        toast.error('File size must be less than 10MB');
        return;
      }
      
      if (!file.type.startsWith('image/')) {
        toast.error('Please select an image file');
        return;
      }

      setSelectedFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreviewUrl(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const verifyCertificate = async () => {
    if (!selectedFile) {
      toast.error('Please select a certificate file');
      return;
    }

    setIsVerifying(true);
    
    try {
      // Simulate verification process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock verification result
      const mockResult: VerificationResult = {
        isValid: Math.random() > 0.2, // 80% chance of being valid
        certificateId: 'CERT-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
        studentName: 'John Doe',
        courseName: 'Web3 Fundamentals',
        blockchain: 'Ethereum',
        transactionHash: '0x' + Array.from({length: 64}, () => '0123456789abcdef'[Math.floor(Math.random() * 16)]).join(''),
        steganographicMessage: 'Certified',
        verificationDate: new Date().toISOString(),
        confidence: Math.floor(Math.random() * 20) + 80 // 80-100%
      };
      
      setVerificationResult(mockResult);
      
      if (mockResult.isValid) {
        toast.success('Certificate verified successfully!');
      } else {
        toast.error('Certificate verification failed');
      }
    } catch (error) {
      toast.error('Verification failed. Please try again.');
    } finally {
      setIsVerifying(false);
    }
  };

  const scanQRCode = () => {
    toast.info('QR Code scanner would open here');
  };

  const clearVerification = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setVerificationResult(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileCheck className="w-6 h-6" />
          Certificate Verifier
        </CardTitle>
        <CardDescription>
          Upload and verify blockchain certificates with steganographic security features
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {!verificationResult ? (
          <>
            <div className="space-y-4">
              <div className="flex flex-wrap gap-4">
                <Button
                  onClick={() => fileInputRef.current?.click()}
                  variant="outline"
                  className="flex items-center gap-2"
                >
                  <Upload className="w-4 h-4" />
                  Upload Certificate
                </Button>
                <Button
                  onClick={scanQRCode}
                  variant="outline"
                  className="flex items-center gap-2"
                >
                  <QrCode className="w-4 h-4" />
                  Scan QR Code
                </Button>
              </div>
              
              <Input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
              />
              
              {selectedFile && (
                <Alert>
                  <CheckCircle className="w-4 h-4" />
                  <AlertDescription>
                    Selected file: {selectedFile.name} ({(selectedFile.size / 1024 / 1024).toFixed(2)} MB)
                  </AlertDescription>
                </Alert>
              )}
            </div>
            
            {previewUrl && (
              <div className="space-y-4">
                <div className="flex justify-center">
                  <img
                    src={previewUrl}
                    alt="Certificate Preview"
                    className="max-w-full h-auto max-h-96 rounded-lg shadow-lg"
                  />
                </div>
                
                <div className="flex flex-wrap gap-4 justify-center">
                  <Button
                    onClick={verifyCertificate}
                    disabled={isVerifying}
                    className="flex items-center gap-2"
                  >
                    {isVerifying ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Verifying...
                      </>
                    ) : (
                      <>
                        <Eye className="w-4 h-4" />
                        Verify Certificate
                      </>
                    )}
                  </Button>
                  
                  <Button
                    variant="outline"
                    onClick={clearVerification}
                    className="flex items-center gap-2"
                  >
                    <XCircle className="w-4 h-4" />
                    Clear
                  </Button>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="space-y-6">
            <Alert className={verificationResult.isValid ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}>
              <div className="flex items-center gap-2">
                {verificationResult.isValid ? (
                  <CheckCircle className="w-5 h-5 text-green-600" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-600" />
                )}
                <AlertDescription className={verificationResult.isValid ? 'text-green-800' : 'text-red-800'}>
                  <strong>{verificationResult.isValid ? 'Valid Certificate' : 'Invalid Certificate'}</strong>
                  <br />
                  Confidence: {verificationResult.confidence}%
                  <br />
                  Verification completed on {new Date(verificationResult.verificationDate).toLocaleString()}
                </AlertDescription>
              </div>
            </Alert>
            
            {previewUrl && (
              <div className="flex justify-center">
                <img
                  src={previewUrl}
                  alt="Certificate"
                  className="max-w-full h-auto max-h-96 rounded-lg shadow-lg"
                />
              </div>
            )}
            
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Certificate Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <p><span className="font-medium">Certificate ID:</span> {verificationResult.certificateId}</p>
                  <p><span className="font-medium">Student Name:</span> {verificationResult.studentName}</p>
                  <p><span className="font-medium">Course:</span> {verificationResult.courseName}</p>
                  <p><span className="font-medium">Blockchain:</span> {verificationResult.blockchain}</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Security Verification</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-sm">Steganographic message verified</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-sm">Blockchain transaction confirmed</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-sm">Certificate hash validated</span>
                  </div>
                  <Badge variant="outline" className="mt-2">
                    Hidden Message: "{verificationResult.steganographicMessage}"
                  </Badge>
                </CardContent>
              </Card>
            </div>
            
            <div className="flex flex-wrap gap-4 justify-center">
              <Button variant="outline" className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                Download Report
              </Button>
              <Button variant="outline" className="flex items-center gap-2">
                <Share2 className="w-4 h-4" />
                Share Result
              </Button>
              <Button
                variant="outline"
                onClick={clearVerification}
                className="flex items-center gap-2"
              >
                <Upload className="w-4 h-4" />
                Verify Another
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </div>
  );
}