import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@shared/components';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: 'What is FamTree?',
    answer: 'FamTree is a comprehensive family tree management system that helps families create, manage, and explore their genealogical records. It features an interactive 3D graph visualization, multi-tenant support, and secure data management.',
  },
  {
    question: 'How do I get started?',
    answer: 'Simply register for an account by creating a tenant (your family group) and setting up an admin account. Once registered, you can start adding family members and building your family tree.',
  },
  {
    question: 'Can I invite family members to collaborate?',
    answer: 'Yes! As a tenant admin, you can create standard user accounts for family members. They will receive a welcome email with a PIN to activate their account and set their own password.',
  },
  {
    question: 'Is my family data secure?',
    answer: 'Absolutely. We use enterprise-grade security with JWT authentication, encrypted passwords, and complete data isolation between tenants. Role-based access control ensures only authorized users can view and edit information.',
  },
  {
    question: 'What kind of relationships can I track?',
    answer: 'You can track parent-child relationships (biological, adoptive, foster, guardian), spousal relationships (married, divorced, separated), and friend relationships. Each relationship can include metadata like dates and confidence scores.',
  },
  {
    question: 'Can I record life events?',
    answer: 'Yes! You can create events like births, deaths, marriages, and other significant life moments. Events can be linked to specific people, locations, and dates.',
  },
  {
    question: 'How does the location system work?',
    answer: 'FamTree uses a hierarchical location system: Earth → Country → State → District → Town → Village. You can browse pre-populated countries and create your own locations as needed.',
  },
  {
    question: 'What happens if I forget my password?',
    answer: 'Contact your tenant admin who can help reset your account. For tenant admins, please contact our support team at support@famtree.com.',
  },
  {
    question: 'Can I export my family tree data?',
    answer: 'Data export features are available for tenant admins. Contact support for more information about export formats and options.',
  },
  {
    question: 'Is there a mobile app?',
    answer: 'Currently, FamTree is a web-based application that works on all devices through your browser. A dedicated mobile app is planned for future release.',
  },
];

export const FAQPage = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Frequently Asked Questions</h1>
        <p className="text-xl text-muted-foreground">
          Find answers to common questions about FamTree
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <Card key={index} className="overflow-hidden">
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full text-left"
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 hover:bg-secondary transition-colors">
                <CardTitle className="text-lg">{faq.question}</CardTitle>
                {openIndex === index ? (
                  <ChevronUp className="h-5 w-5 text-muted-foreground" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-muted-foreground" />
                )}
              </CardHeader>
            </button>
            {openIndex === index && (
              <CardContent className="pt-0">
                <p className="text-muted-foreground">{faq.answer}</p>
              </CardContent>
            )}
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Still have questions?</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-4">
            If you couldn't find the answer you're looking for, feel free to contact our support team.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center px-4 py-2 rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Contact Support
          </a>
        </CardContent>
      </Card>
    </div>
  );
};
