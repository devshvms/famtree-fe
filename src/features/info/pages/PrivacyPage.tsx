import { Card, CardHeader, CardTitle, CardContent } from '@shared/components';

export const PrivacyPage = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Privacy Policy</h1>
        <p className="text-muted-foreground">Last updated: December 2024</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>1. Information We Collect</CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground space-y-2">
          <p><strong>Account Information:</strong> Email address, password (encrypted), and tenant details.</p>
          <p><strong>Family Tree Data:</strong> Names, dates, relationships, locations, and biographical information you choose to add.</p>
          <p><strong>Usage Data:</strong> Log data including IP address, browser type, and pages visited.</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>2. How We Use Your Information</CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground space-y-2">
          <p>We use your information to:</p>
          <ul className="list-disc list-inside space-y-1 ml-4">
            <li>Provide and maintain the FamTree service</li>
            <li>Authenticate your identity and manage your account</li>
            <li>Store and organize your family tree data</li>
            <li>Send important service notifications</li>
            <li>Improve our service and develop new features</li>
            <li>Ensure security and prevent fraud</li>
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>3. Data Storage and Security</CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground space-y-2">
          <p>
            Your data is stored securely using industry-standard encryption. We use MongoDB for user and tenant data, and Neo4j for family tree relationships.
          </p>
          <p>
            Passwords are hashed using BCrypt. JWT tokens are used for authentication with 24-hour expiry.
          </p>
          <p>
            Each tenant's data is completely isolated - no cross-tenant access is possible.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>4. Data Sharing</CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground space-y-2">
          <p>
            We do not sell, trade, or rent your personal information to third parties.
          </p>
          <p>
            Your family tree data is only accessible to users within your tenant who have been granted access by the tenant admin.
          </p>
          <p>
            We may share data only in the following circumstances:
          </p>
          <ul className="list-disc list-inside space-y-1 ml-4">
            <li>With your explicit consent</li>
            <li>To comply with legal obligations</li>
            <li>To protect our rights and prevent fraud</li>
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>5. Your Rights</CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground space-y-2">
          <p>You have the right to:</p>
          <ul className="list-disc list-inside space-y-1 ml-4">
            <li>Access your personal data</li>
            <li>Correct inaccurate data</li>
            <li>Request deletion of your data</li>
            <li>Export your family tree data</li>
            <li>Withdraw consent for data processing</li>
          </ul>
          <p>
            To exercise these rights, contact us at{' '}
            <a href="mailto:privacy@famtree.com" className="text-primary hover:underline">
              privacy@famtree.com
            </a>
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>6. Cookies and Tracking</CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground space-y-2">
          <p>
            We use local storage to maintain your authentication session and theme preferences.
          </p>
          <p>
            We do not use third-party tracking cookies or analytics services.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>7. Children's Privacy</CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground space-y-2">
          <p>
            FamTree is not intended for use by children under 13. We do not knowingly collect personal information from children under 13.
          </p>
          <p>
            While family trees may contain information about minors, account holders must be 13 or older.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>8. Data Retention</CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground space-y-2">
          <p>
            We retain your data for as long as your account is active or as needed to provide services.
          </p>
          <p>
            Audit logs are retained for security and compliance purposes.
          </p>
          <p>
            Upon account deletion, your data will be permanently removed within 30 days.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>9. Changes to Privacy Policy</CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground space-y-2">
          <p>
            We may update this Privacy Policy from time to time. We will notify you of any material changes by email or through the service.
          </p>
          <p>
            Your continued use after changes constitutes acceptance of the updated policy.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>10. Contact Us</CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground">
          <p>
            If you have questions about this Privacy Policy, please contact us at{' '}
            <a href="mailto:privacy@famtree.com" className="text-primary hover:underline">
              privacy@famtree.com
            </a>
          </p>
        </CardContent>
      </Card>
    </div>
  );
};
