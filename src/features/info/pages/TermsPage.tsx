import { Card, CardHeader, CardTitle, CardContent } from '@shared/components';

export const TermsPage = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Terms and Conditions</h1>
        <p className="text-muted-foreground">Last updated: December 2024</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>1. Acceptance of Terms</CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground space-y-2">
          <p>
            By accessing and using FamTree, you accept and agree to be bound by the terms and provision of this agreement.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>2. Use License</CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground space-y-2">
          <p>
            Permission is granted to temporarily use FamTree for personal, non-commercial family tree management purposes.
          </p>
          <p>This license shall automatically terminate if you violate any of these restrictions.</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>3. User Accounts</CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground space-y-2">
          <p>
            You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.
          </p>
          <p>
            You agree to immediately notify us of any unauthorized use of your account.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>4. User Content</CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground space-y-2">
          <p>
            You retain all rights to the family data and content you upload to FamTree.
          </p>
          <p>
            You are responsible for ensuring you have the right to share information about other individuals in your family tree.
          </p>
          <p>
            You agree not to upload content that is illegal, offensive, or violates the rights of others.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>5. Privacy</CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground space-y-2">
          <p>
            Your use of FamTree is also governed by our Privacy Policy. Please review our Privacy Policy to understand our practices.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>6. Data Security</CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground space-y-2">
          <p>
            We implement reasonable security measures to protect your data. However, no method of transmission over the internet is 100% secure.
          </p>
          <p>
            You acknowledge that you provide your information at your own risk.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>7. Termination</CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground space-y-2">
          <p>
            We may terminate or suspend your account immediately, without prior notice, for any breach of these Terms.
          </p>
          <p>
            Upon termination, your right to use the service will immediately cease.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>8. Limitation of Liability</CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground space-y-2">
          <p>
            FamTree shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the service.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>9. Changes to Terms</CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground space-y-2">
          <p>
            We reserve the right to modify these terms at any time. We will notify users of any material changes.
          </p>
          <p>
            Your continued use of FamTree after changes constitutes acceptance of the new terms.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>10. Contact Information</CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground">
          <p>
            If you have any questions about these Terms, please contact us at{' '}
            <a href="mailto:legal@famtree.com" className="text-primary hover:underline">
              legal@famtree.com
            </a>
          </p>
        </CardContent>
      </Card>
    </div>
  );
};
