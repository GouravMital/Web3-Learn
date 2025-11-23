import Navigation from '@/components/Navigation';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import CertificateGenerator from '@/components/certificates/CertificateGenerator';
import CertificateVerifier from '@/components/certificates/CertificateVerifier';
import LearningQuests from '@/components/certificates/LearningQuests';
import CertificateGallery from '@/components/certificates/CertificateGallery';

export default function Certificates() {
  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-background pt-20 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">Web3 Certificates</h1>
            <p className="text-muted-foreground">
              Generate, verify, and manage blockchain-verified certificates for your Web3 learning journey
            </p>
          </div>
          
          <Tabs defaultValue="generator" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="generator">Certificate Generator</TabsTrigger>
              <TabsTrigger value="verifier">Certificate Verifier</TabsTrigger>
              <TabsTrigger value="quests">Learning Quests</TabsTrigger>
              <TabsTrigger value="gallery">Gallery</TabsTrigger>
            </TabsList>
            
            <TabsContent value="generator">
              <Card className="p-6">
                <CertificateGenerator />
              </Card>
            </TabsContent>
            
            <TabsContent value="verifier">
              <Card className="p-6">
                <CertificateVerifier />
              </Card>
            </TabsContent>
            
            <TabsContent value="quests">
              <Card className="p-6">
                <LearningQuests />
              </Card>
            </TabsContent>
            
            <TabsContent value="gallery">
              <Card className="p-6">
                <CertificateGallery />
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </>
  );
}