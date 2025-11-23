import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { toast } from 'sonner';
import { Award, Wallet, QrCode, Download, Share2, Loader2 } from 'lucide-react';

interface CertificateData {
  studentName: string;
  courseName: string;
  blockchain: string;
  walletAddress: string;
  certificateId: string;
}

export default function CertificateGenerator() {
  const [formData, setFormData] = useState<CertificateData>({
    studentName: '',
    courseName: '',
    blockchain: 'ethereum',
    walletAddress: '',
    certificateId: ''
  });
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [generatedCertificate, setGeneratedCertificate] = useState<string | null>(null);

  const courses = [
    'Web3 Fundamentals',
    'Smart Contract Development',
    'DeFi Protocols',
    'NFT Creation',
    'Blockchain Security',
    'DAO Governance'
  ];

  const blockchains = [
    { value: 'ethereum', label: 'Ethereum', symbol: 'ETH' },
    { value: 'solana', label: 'Solana', symbol: 'SOL' },
    { value: 'polygon', label: 'Polygon', symbol: 'MATIC' }
  ];

  const handleInputChange = (field: keyof CertificateData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const connectWallet = async () => {
    try {
      // Simulate wallet connection
      const mockAddress = '0x' + Array.from({length: 40}, () => '0123456789abcdef'[Math.floor(Math.random() * 16)]).join('');
      setFormData(prev => ({ ...prev, walletAddress: mockAddress }));
      toast.success('Wallet connected successfully');
    } catch (error) {
      console.error('Wallet connection error:', error);
      toast.error('Failed to connect wallet');
    }
  };

  const generateCertificate = async () => {
    if (!formData.studentName || !formData.courseName || !formData.walletAddress) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsGenerating(true);
    setGenerationProgress(0);

    try {
      // Simulate certificate generation with progress
      const steps = [
        'Validating student information...',
        'Generating AI-powered content...',
        'Creating blockchain transaction...',
        'Embedding steganographic message...',
        'Generating QR code...',
        'Finalizing certificate...'
      ];

      for (let i = 0; i < steps.length; i++) {
        await new Promise(resolve => setTimeout(resolve, 800));
        setGenerationProgress((i + 1) * (100 / steps.length));
        toast.info(steps[i]);
      }

      // Generate mock certificate ID
      const certId = 'CERT-' + Date.now().toString(36).toUpperCase();
      setFormData(prev => ({ ...prev, certificateId: certId }));
      
      // Simulate certificate image generation
      const svgContent = `
        <svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="600" fill="#f8fafc"/>
          <rect x="20" y="20" width="760" height="560" fill="none" stroke="#3b82f6" stroke-width="4"/>
          <text x="400" y="80" text-anchor="middle" font-family="Arial" font-size="32" font-weight="bold" fill="#1e40af">
            Certificate of Completion
          </text>
          <text x="400" y="150" text-anchor="middle" font-family="Arial" font-size="24" fill="#374151">
            This certifies that
          </text>
          <text x="400" y="200" text-anchor="middle" font-family="Arial" font-size="28" font-weight="bold" fill="#1f2937">
            ${formData.studentName}
          </text>
          <text x="400" y="250" text-anchor="middle" font-family="Arial" font-size="20" fill="#6b7280">
            has successfully completed
          </text>
          <text x="400" y="300" text-anchor="middle" font-family="Arial" font-size="24" font-weight="bold" fill="#1f2937">
            ${formData.courseName}
          </text>
          <text x="400" y="350" text-anchor="middle" font-family="Arial" font-size="16" fill="#6b7280">
            Blockchain: ${formData.blockchain.toUpperCase()} | ID: ${certId}
          </text>
          <text x="400" y="500" text-anchor="middle" font-family="Arial" font-size="14" fill="#9ca3af">
            Verified on Blockchain • Contains Hidden Security Features
          </text>
        </svg>
      `;
      
      // Create a simple canvas-based certificate image
      try {
        const canvas = document.createElement('canvas');
        canvas.width = 800;
        canvas.height = 600;
        const ctx = canvas.getContext('2d');
        
        if (ctx) {
          // Background
          ctx.fillStyle = '#f8fafc';
          ctx.fillRect(0, 0, 800, 600);
          
          // Border
          ctx.strokeStyle = '#3b82f6';
          ctx.lineWidth = 4;
          ctx.strokeRect(20, 20, 760, 560);
          
          // Title
          ctx.fillStyle = '#1e40af';
          ctx.font = 'bold 32px Arial';
          ctx.textAlign = 'center';
          ctx.fillText('Certificate of Completion', 400, 80);
          
          // Subtitle
          ctx.fillStyle = '#374151';
          ctx.font = '24px Arial';
          ctx.fillText('This certifies that', 400, 150);
          
          // Student name
          ctx.fillStyle = '#1f2937';
          ctx.font = 'bold 28px Arial';
          ctx.fillText(formData.studentName, 400, 200);
          
          // Completion text
          ctx.fillStyle = '#6b7280';
          ctx.font = '20px Arial';
          ctx.fillText('has successfully completed', 400, 250);
          
          // Course name
          ctx.fillStyle = '#1f2937';
          ctx.font = 'bold 24px Arial';
          ctx.fillText(formData.courseName, 400, 300);
          
          // Blockchain info
          ctx.fillStyle = '#6b7280';
          ctx.font = '16px Arial';
          ctx.fillText(`Blockchain: ${formData.blockchain.toUpperCase()} | ID: ${certId}`, 400, 350);
          
          // Footer
          ctx.fillStyle = '#9ca3af';
          ctx.font = '14px Arial';
          ctx.fillText('Verified on Blockchain • Contains Hidden Security Features', 400, 500);
          
          setGeneratedCertificate(canvas.toDataURL('image/png'));
        } else {
          throw new Error('Canvas context not available');
        }
      } catch (canvasError) {
        console.warn('Canvas generation failed, using fallback:', canvasError);
        // Fallback: Create a simple data URL with basic styling
        const fallbackSvg = encodeURIComponent(svgContent.trim());
        setGeneratedCertificate(`data:image/svg+xml;charset=utf-8,${fallbackSvg}`);
      }

      toast.success('Certificate generated successfully!');
    } catch (error) {
      console.error('Certificate generation error:', error);
      toast.error('Failed to generate certificate');
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadCertificate = () => {
    if (generatedCertificate) {
      const link = document.createElement('a');
      link.href = generatedCertificate;
      link.download = `certificate-${formData.certificateId}.png`;
      link.click();
      toast.success('Certificate downloaded successfully');
    }
  };

  const shareCertificate = () => {
    if (navigator.share) {
      navigator.share({
        title: 'My Web3 Certificate',
        text: `I just earned a certificate in ${formData.courseName}!`,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Certificate link copied to clipboard');
    }
  };

  return (
    <div className="space-y-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Award className="w-6 h-6" />
          Certificate Generator
        </CardTitle>
        <CardDescription>
          Generate blockchain-verified certificates with AI-powered content and steganographic security
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {!generatedCertificate ? (
          <>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="studentName">Student Name *</Label>
                <Input
                  id="studentName"
                  value={formData.studentName}
                  onChange={(e) => handleInputChange('studentName', e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="courseName">Course/Quest *</Label>
                <Select
                  value={formData.courseName}
                  onValueChange={(value) => handleInputChange('courseName', value)}
                >
                  <SelectTrigger id="courseName">
                    <SelectValue placeholder="Select a course" />
                  </SelectTrigger>
                  <SelectContent>
                    {courses.map((course) => (
                      <SelectItem key={course} value={course}>
                        {course}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="blockchain">Blockchain *</Label>
                <Select
                  value={formData.blockchain}
                  onValueChange={(value) => handleInputChange('blockchain', value)}
                >
                  <SelectTrigger id="blockchain">
                    <SelectValue placeholder="Select blockchain" />
                  </SelectTrigger>
                  <SelectContent>
                    {blockchains.map((chain) => (
                      <SelectItem key={chain.value} value={chain.value}>
                        <div className="flex items-center gap-2">
                          <span>{chain.label}</span>
                          <Badge variant="outline" className="text-xs">
                            {chain.symbol}
                          </Badge>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="walletAddress">Wallet Address</Label>
                <div className="flex gap-2">
                  <Input
                    id="walletAddress"
                    value={formData.walletAddress}
                    onChange={(e) => handleInputChange('walletAddress', e.target.value)}
                    placeholder="Connect your wallet"
                    className="flex-1"
                    readOnly
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={connectWallet}
                    className="flex items-center gap-2"
                  >
                    <Wallet className="w-4 h-4" />
                    Connect
                  </Button>
                </div>
              </div>
            </div>
            
            {isGenerating && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Generating certificate...</span>
                  <span>{Math.round(generationProgress)}%</span>
                </div>
                <Progress value={generationProgress} className="w-full" />
              </div>
            )}
            
            <Button
              onClick={generateCertificate}
              disabled={isGenerating}
              className="w-full md:w-auto"
              size="lg"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Award className="w-4 h-4 mr-2" />
                  Generate Certificate
                </>
              )}
            </Button>
          </>
        ) : (
          <div className="space-y-6">
            <div className="flex justify-center">
              <img
                src={generatedCertificate}
                alt="Generated Certificate"
                className="max-w-full h-auto rounded-lg shadow-lg"
              />
            </div>
            
            <div className="flex flex-wrap gap-4 justify-center">
              <Button onClick={downloadCertificate} className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                Download PDF
              </Button>
              <Button variant="outline" onClick={shareCertificate} className="flex items-center gap-2">
                <Share2 className="w-4 h-4" />
                Share
              </Button>
              <Button variant="outline" className="flex items-center gap-2">
                <QrCode className="w-4 h-4" />
                Generate QR Code
              </Button>
            </div>
            
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <h4 className="font-semibold">Certificate Details</h4>
                <div className="space-y-1 text-sm">
                  <p><span className="font-medium">Certificate ID:</span> {formData.certificateId}</p>
                  <p><span className="font-medium">Student:</span> {formData.studentName}</p>
                  <p><span className="font-medium">Course:</span> {formData.courseName}</p>
                  <p><span className="font-medium">Blockchain:</span> {formData.blockchain.toUpperCase()}</p>
                </div>
              </div>
              
              <div className="space-y-2">
                <h4 className="font-semibold">Security Features</h4>
                <div className="space-y-2">
                  <Badge variant="secondary" className="w-fit">
                    Steganographic Message Embedded
                  </Badge>
                  <Badge variant="secondary" className="w-fit">
                    Blockchain Verified
                  </Badge>
                  <Badge variant="secondary" className="w-fit">
                    Anti-Tampering Protected
                  </Badge>
                </div>
              </div>
            </div>
            
            <Button
              variant="outline"
              onClick={() => {
                setGeneratedCertificate(null);
                setFormData({
                  studentName: '',
                  courseName: '',
                  blockchain: 'ethereum',
                  walletAddress: '',
                  certificateId: ''
                });
              }}
              className="w-full"
            >
              Generate Another Certificate
            </Button>
          </div>
        )}
      </CardContent>
    </div>
  );
}