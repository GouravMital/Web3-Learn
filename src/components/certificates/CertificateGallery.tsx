import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { Search, Download, Share2, Eye, Award, Calendar, User, Filter } from 'lucide-react';

interface Certificate {
  id: string;
  studentName: string;
  courseName: string;
  blockchain: string;
  certificateId: string;
  issueDate: string;
  verified: boolean;
  imageUrl: string;
}

export default function CertificateGallery() {
  const [certificates] = useState<Certificate[]>([
    {
      id: '1',
      studentName: 'Alice Johnson',
      courseName: 'Web3 Fundamentals',
      blockchain: 'Ethereum',
      certificateId: 'CERT-ABC123',
      issueDate: '2024-01-15',
      verified: true,
      imageUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgZmlsbD0iI2Y4ZmFmYyIvPjx0ZXh0IHg9IjIwMCIgeT0iNTAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIyNCIgZmlsbD0iIzFlNDBhZiI+V2ViMyBGdW5kYW1lbnRhbHM8L3RleHQ+PHRleHQgeD0iMjAwIiB5PSIxNTAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxOCIgZmlsbD0iIzM3NDE1MSI+QWxpY2UgSm9obnNvbjwvdGV4dD48dGV4dCB4PSIyMDAiIHk9IjI1MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjE0IiBmaWxsPSIjNmI3MjgwIj5DZXJ0aWZpZWQ6IEVUSCBBQkMxMjM8L3RleHQ+PC9zdmc+'
    },
    {
      id: '2',
      studentName: 'Bob Smith',
      courseName: 'Smart Contract Development',
      blockchain: 'Solana',
      certificateId: 'CERT-DEF456',
      issueDate: '2024-01-20',
      verified: true,
      imageUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgZmlsbD0iI2ZmZjNlMCIvPjx0ZXh0IHg9IjIwMCIgeT0iNTAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIyNCIgZmlsbD0iI2RjMjYyNiI+U21hcnQgQ29udHJhY3RzPC90ZXh0Pjx0ZXh0IHg9IjIwMCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTgiIGZpbGw9IiMzNzQxNTEiPkJvYiBTbWl0aDwvdGV4dD48dGV4dCB4PSIyMDAiIHk9IjI1MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjE0IiBmaWxsPSIjNmI3MjgwIj5DZXJ0aWZpZWQ6IFNPTCBERUY0NTY8L3RleHQ+PC9zdmc+'
    },
    {
      id: '3',
      studentName: 'Carol Davis',
      courseName: 'DeFi Protocols',
      blockchain: 'Polygon',
      certificateId: 'CERT-GHI789',
      issueDate: '2024-01-25',
      verified: true,
      imageUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgZmlsbD0iI2UwZjJmMSIvPjx0ZXh0IHg9IjIwMCIgeT0iNTAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIyNCIgZmlsbD0iIzA1OWY2OSI+RGVGaSBQcm90b2NvbHM8L3RleHQ+PHRleHQgeD0iMjAwIiB5PSIxNTAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxOCIgZmlsbD0iIzM3NDE1MSI+Q2Fyb2wgRGF2aXM8L3RleHQ+PHRleHQgeD0iMjAwIiB5PSIyNTAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzZiNzI4MCI+Q2VydGlmaWVkOiBNQVRJQyBHSEk3ODk8L3RleHQ+PC9zdmc+'
    }
  ]);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [blockchainFilter, setBlockchainFilter] = useState('all');
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);

  const filteredCertificates = certificates.filter(cert => {
    const matchesSearch = cert.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cert.courseName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cert.certificateId.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesBlockchain = blockchainFilter === 'all' || cert.blockchain.toLowerCase() === blockchainFilter;
    
    return matchesSearch && matchesBlockchain;
  });

  const downloadCertificate = (cert: Certificate) => {
    const link = document.createElement('a');
    link.href = cert.imageUrl;
    link.download = `certificate-${cert.certificateId}.png`;
    link.click();
    toast.success('Certificate downloaded successfully');
  };

  const shareCertificate = (cert: Certificate) => {
    if (navigator.share) {
      navigator.share({
        title: `${cert.studentName}'s Web3 Certificate`,
        text: `Check out this Web3 certificate for ${cert.courseName}!`,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Certificate link copied to clipboard');
    }
  };

  const viewCertificate = (cert: Certificate) => {
    setSelectedCertificate(cert);
  };

  return (
    <div className="space-y-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Award className="w-6 h-6" />
          Certificate Gallery
        </CardTitle>
        <CardDescription>
          Browse and manage all your blockchain-verified certificates
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Search and Filter */}
        <div className="flex flex-col gap-4 md:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search certificates..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <Select value={blockchainFilter} onValueChange={setBlockchainFilter}>
            <SelectTrigger className="w-full md:w-48">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Filter by blockchain" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Blockchains</SelectItem>
              <SelectItem value="ethereum">Ethereum</SelectItem>
              <SelectItem value="solana">Solana</SelectItem>
              <SelectItem value="polygon">Polygon</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        {/* Certificates Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredCertificates.map((cert) => (
            <Card key={cert.id} className="overflow-hidden">
              <div className="aspect-video bg-gradient-to-br from-blue-50 to-purple-50 relative">
                <img
                  src={cert.imageUrl}
                  alt={`Certificate for ${cert.courseName}`}
                  className="w-full h-full object-cover"
                />
                {cert.verified && (
                  <Badge className="absolute top-2 right-2 bg-green-500 text-white">
                    <Award className="w-3 h-3 mr-1" />
                    Verified
                  </Badge>
                )}
              </div>
              
              <CardContent className="p-4 space-y-3">
                <div className="space-y-2">
                  <h3 className="font-semibold text-lg">{cert.courseName}</h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <User className="w-4 h-4" />
                    <span>{cert.studentName}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(cert.issueDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{cert.blockchain}</Badge>
                    <Badge variant="secondary">{cert.certificateId}</Badge>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => viewCertificate(cert)}
                    className="flex items-center gap-1 flex-1"
                  >
                    <Eye className="w-4 h-4" />
                    View
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => downloadCertificate(cert)}
                    className="flex items-center gap-1"
                  >
                    <Download className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => shareCertificate(cert)}
                    className="flex items-center gap-1"
                  >
                    <Share2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {filteredCertificates.length === 0 && (
          <div className="text-center py-12">
            <Award className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold text-muted-foreground mb-2">No certificates found</h3>
            <p className="text-muted-foreground">
              {searchTerm || blockchainFilter !== 'all' 
                ? 'Try adjusting your search or filter criteria'
                : 'Complete learning quests to earn your first certificate!'
              }
            </p>
          </div>
        )}
        
        {/* Certificate Modal */}
        {selectedCertificate && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Certificate Details</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedCertificate(null)}
                  >
                    ×
                  </Button>
                </CardTitle>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <div className="aspect-video bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg">
                  <img
                    src={selectedCertificate.imageUrl}
                    alt={`Certificate for ${selectedCertificate.courseName}`}
                    className="w-full h-full object-contain rounded-lg"
                  />
                </div>
                
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <h4 className="font-semibold">Certificate Information</h4>
                    <div className="space-y-1 text-sm">
                      <p><span className="font-medium">Certificate ID:</span> {selectedCertificate.certificateId}</p>
                      <p><span className="font-medium">Student:</span> {selectedCertificate.studentName}</p>
                      <p><span className="font-medium">Course:</span> {selectedCertificate.courseName}</p>
                      <p><span className="font-medium">Issue Date:</span> {new Date(selectedCertificate.issueDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="font-semibold">Verification Status</h4>
                    <div className="space-y-2">
                      <Badge className={selectedCertificate.verified ? 'bg-green-500' : 'bg-yellow-500'}>
                        {selectedCertificate.verified ? 'Verified' : 'Pending'}
                      </Badge>
                      <Badge variant="outline">{selectedCertificate.blockchain}</Badge>
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-2 justify-center">
                  <Button onClick={() => downloadCertificate(selectedCertificate)} className="flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    Download
                  </Button>
                  <Button variant="outline" onClick={() => shareCertificate(selectedCertificate)} className="flex items-center gap-2">
                    <Share2 className="w-4 h-4" />
                    Share
                  </Button>
                  <Button variant="outline" onClick={() => setSelectedCertificate(null)}>
                    Close
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </CardContent>
    </div>
  );
}