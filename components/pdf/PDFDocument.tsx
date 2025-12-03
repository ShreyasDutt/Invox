import React from "react";
import { Document, Page, Text, View, Image } from "@react-pdf/renderer";
import { createTw } from "react-pdf-tailwind";

const tw = createTw({
  theme: {
    extend: {
      colors: {
        background: "#0A0A0A",
        borderColor: "#1c1c1c",
      },
      fontSize: {
        "2xs": "0.625rem",
        "3xs": "0.5rem",
      },
    },
  },
});

// Dummy data
const dummyInvoice = {
  invoiceDetails: {
    prefix: "INV-",
    serialNumber: "00123",
    date: new Date("2024-11-15"),
    dueDate: new Date("2024-12-15"),
    paymentTerms: "Net 30",
    currency: "USD",
    billingDetails: [
      { label: "Tax", type: "percentage", value: 10 },
      { label: "Shipping", type: "fixed", value: 25 },
    ],
  },
  companyDetails: {
    name: "ACME Corporation",
    address: "123 Business Street, San Francisco, CA 94102",
    logo: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=200&h=200&fit=crop",
    signature: "https://images.unsplash.com/photo-1583468982228-19f19164aee2?w=200&h=200&fit=crop",
    metadata: [
      { label: "Email", value: "hello@acme.com" },
      { label: "Phone", value: "+1 (555) 123-4567" },
      { label: "Tax ID", value: "12-3456789" },
    ],
  },
  clientDetails: {
    name: "Tech Innovations Ltd",
    address: "456 Client Avenue, New York, NY 10001",
    metadata: [
      { label: "Email", value: "billing@techinnovations.com" },
      { label: "Phone", value: "+1 (555) 987-6543" },
    ],
  },
  items: [
    { name: "Web Development Services", description: "Custom website design and development", quantity: 40, unitPrice: 150 },
    { name: "SEO Optimization", description: "3-month SEO campaign", quantity: 1, unitPrice: 2500 },
    { name: "Content Creation", description: "Blog posts and marketing content", quantity: 10, unitPrice: 200 },
    { name: "Hosting & Maintenance", description: "Annual hosting and site maintenance", quantity: 1, unitPrice: 1200 },
  ],
  metadata: {
    paymentInformation: [
      { label: "Bank Name", value: "First National Bank" },
      { label: "Account Number", value: "****6789" },
      { label: "Routing Number", value: "123456789" },
      { label: "SWIFT", value: "FNBAUS33" },
    ],
    terms: "Payment is due within 30 days of invoice date. Late payments may incur a 1.5% monthly interest charge. Please include invoice number with payment.",
    notes: "Thank you for your business! We appreciate your partnership and look forward to continuing our work together.",
  },
};

// Helper functions
const getSubTotalValue = (data: typeof dummyInvoice) =>
  data.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);

const getTotalValue = (data: typeof dummyInvoice) => {
  const subtotal = getSubTotalValue(data);
  let total = subtotal;
  
  data.invoiceDetails.billingDetails.forEach((detail) => {
    if (detail.type === "percentage") {
      total += (subtotal * detail.value) / 100;
    } else {
      total += detail.value;
    }
  });
  
  return total;
};

const formatCurrencyText = (currency: string, value: number) => {
  const symbols: Record<string, string> = { USD: "$", EUR: "€", GBP: "£" };
  return `${symbols[currency] || currency} ${value.toFixed(2)}`;
};

const toWords = (num: number): string => {
  const ones = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];
  const tens = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
  const teens = ["ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
  
  if (num === 0) return "zero";
  
  const convert = (n: number): string => {
    if (n < 10) return ones[n];
    if (n < 20) return teens[n - 10];
    if (n < 100) return tens[Math.floor(n / 10)] + (n % 10 ? " " + ones[n % 10] : "");
    if (n < 1000) return ones[Math.floor(n / 100)] + " hundred" + (n % 100 ? " " + convert(n % 100) : "");
    if (n < 1000000) return convert(Math.floor(n / 1000)) + " thousand" + (n % 1000 ? " " + convert(n % 1000) : "");
    return n.toString();
  };
  
  const dollars = Math.floor(num);
  const cents = Math.round((num - dollars) * 100);
  
  let result = convert(dollars) + " dollars";
  if (cents > 0) result += " and " + convert(cents) + " cents";
  
  return result;
};

export const DummyInvoicePDF: React.FC = () => {
  const data = dummyInvoice;
  const subtotal = getSubTotalValue(data);
  const total = getTotalValue(data);

  return (
    <Document
      style={tw('bg-black')}
      title={`Invoice-${data.invoiceDetails.prefix}${data.invoiceDetails.serialNumber}`}
      author={data.companyDetails.name}
      creator={data.companyDetails.name}
      producer="Invoicely"
    >
      <Page size="A4" style={tw("text-sm text-black bg-black border border-borderColor")}>
        {/* Header with Invoice Number */}
        <View style={tw("flex flex-row border-b border-borderColor p-4 bg-background")}>
          <Text style={tw("font-medium text-[40px] leading-[40px] tracking-tighter text-neutral-100")}>
            {data.invoiceDetails.prefix}
            <Text style={tw("tracking-tighter text-neutral-100")}>
              {data.invoiceDetails.serialNumber}
            </Text>
          </Text>
        </View>

        {/* Invoice Details and Logo */}
        <View style={tw("flex flex-row justify-between border-b border-borderColor bg-background")}>
          {/* Invoice Details */}
          <View style={tw("flex flex-col gap-1 p-4 pr-8 border-r border-borderColor bg-background")}>
            <View style={tw("flex flex-row items-center gap-1")}>
              <Text style={tw("text-2xs min-w-[100px] text-neutral-700")}>Serial Number</Text>
              <Text style={tw("text-2xs font-normal text-neutral-300")}>{data.invoiceDetails.serialNumber}</Text>
            </View>
            <View style={tw("flex flex-row items-center gap-1")}>
              <Text style={tw("text-2xs min-w-[100px] text-neutral-700")}>Date</Text>
              <Text style={tw("text-2xs font-normal text-neutral-300")}>
                {data.invoiceDetails.date.toLocaleDateString("en-GB")}
              </Text>
            </View>
            <View style={tw("flex flex-row items-center gap-1")}>
              <Text style={tw("text-2xs min-w-[100px] text-neutral-700")}>Due Date</Text>
              <Text style={tw("text-2xs font-normal text-neutral-300")}>
                {data.invoiceDetails.dueDate.toLocaleDateString("en-GB")}
              </Text>
            </View>
            <View style={tw("flex flex-row items-center gap-1")}>
              <Text style={tw("text-2xs min-w-[100px] text-neutral-700")}>Payment Terms</Text>
              <Text style={tw("text-2xs font-normal text-neutral-300")}>{data.invoiceDetails.paymentTerms}</Text>
            </View>
            <View style={tw("flex flex-row items-center gap-1")}>
              <Text style={tw("text-2xs min-w-[100px] text-neutral-700")}>Currency</Text>
              <Text style={tw("text-2xs font-normal text-neutral-300")}>{data.invoiceDetails.currency}</Text>
            </View>
          </View>

          {/* Invoice Logo */}
          <View style={tw("flex items-center justify-center border-l border-borderColor bg-background")}>
            <Image
              style={{
                aspectRatio: 1 / 1,
                ...tw("w-32 h-32 object-contain object-right"),
              }}
              src={data.companyDetails.logo}
            />
          </View>
        </View>

        {/* Billing Details */}
        <View style={tw("flex flex-row w-full gap-2.5 border-b border-borderColor")}>
          <View style={tw("flex flex-col gap-1.5 p-4 w-1/2")}>
            <Text style={tw("text-neutral-600")}>Billed By</Text>
            <Text style={tw("text-sm text-neutral-100")}>{data.companyDetails.name}</Text>
            <Text style={tw("text-2xs font-normal text-neutral-400")}>{data.companyDetails.address}</Text>
            {data.companyDetails.metadata.map((metadata) => (
              <View key={metadata.label} style={tw("flex flex-row items-center gap-1")}>
                <Text style={tw("text-2xs text-neutral-600")}>{metadata.label}</Text>
                <Text style={tw("text-2xs font-normal text-neutral-400")}>{metadata.value}</Text>
              </View>
            ))}
          </View>
          <View style={tw("flex flex-col gap-1.5 p-4 w-1/2 border-l border-borderColor")}>
            <Text style={tw("text-neutral-600")}>Billed To</Text>
            <Text style={tw("text-sm text-neutral-100")}>{data.clientDetails.name}</Text>
            <Text style={tw("text-2xs font-normal text-neutral-400")}>{data.clientDetails.address}</Text>
            {data.clientDetails.metadata.map((metadata) => (
              <View key={metadata.label} style={tw("flex flex-row items-center gap-1")}>
                <Text style={tw("text-2xs leading-[10px] text-neutral-600")}>{metadata.label}</Text>
                <Text style={tw("text-2xs leading-[10px] font-normal text-neutral-400")}>{metadata.value}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Items Table */}
        <View style={tw("grow bg-background")}>
          <View style={tw("flex-row flex items-center px-4 py-2.5 text-sm text-neutral-100 border-b border-borderColor bg-background")}>
            <Text style={tw("w-[60%]")}>Item</Text>
            <Text style={tw("w-[10%] text-center")}>Qty</Text>
            <Text style={tw("w-[15%] text-right")}>Price</Text>
            <Text style={tw("w-[15%] text-right")}>Total</Text>
          </View>
          <View style={tw("flex flex-col")}>
            {data.items.map((item, index) => (
              <View
                key={index}
                style={tw(
                  `flex-row px-4 py-3 text-2xs border-b border-borderColor ${
                    index % 2 === 0 ? "bg-[#111111]" : "bg-background"
                  }`
                )}
              >
                <View style={tw("flex flex-col w-[60%]")}>
                  <Text style={tw("w-full text-xs leading-[12px] text-neutral-100")}>{item.name}</Text>
                  <Text style={tw("text-2xs leading-[10px] mt-1 font-normal text-neutral-700")}>
                    {item.description}
                  </Text>
                </View>
                <Text style={tw("w-[10%] text-center tracking-tighter text-neutral-100")}>
                  {item.quantity}
                </Text>
                <Text style={tw("w-[15%] text-right tracking-tighter text-neutral-100")}>
                  {formatCurrencyText(data.invoiceDetails.currency, item.unitPrice)}
                </Text>
                <Text style={tw("w-[15%] text-right tracking-tighter text-neutral-100")}>
                  {formatCurrencyText(data.invoiceDetails.currency, item.quantity * item.unitPrice)}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Footer: Metadata and Pricing */}
        <View style={tw("flex flex-row border-t border-borderColor bg-background")}>
          <View style={tw("flex flex-col w-1/2 border-r border-borderColor bg-background")}>
            {/* Payment Information */}
            {data.metadata.paymentInformation.length > 0 && (
              <View style={tw("flex flex-col gap-0.5 pr-2.5 p-4 bg-background")}>
                <Text style={tw("text-white text-sm")}>Payment Information</Text>
                <View style={tw("flex flex-col gap-0.5 mt-1.5")}>
                  {data.metadata.paymentInformation.map((paymentInformation, index) => (
                    <View key={index} style={tw("flex flex-row items-center gap-1")}>
                      <Text style={tw("text-2xs min-w-[100px] text-neutral-600")}>{paymentInformation.label}</Text>
                      <Text style={tw("text-2xs font-normal text-neutral-400")}>{paymentInformation.value}</Text>
                    </View>
                  ))}
                </View>
              </View>
            )}
            {/* Terms and conditions */}
            {data.metadata.terms && (
              <View style={tw("flex flex-col gap-0.5 p-4 border-t border-borderColor bg-background")}>
                <Text style={tw("text-white text-sm")}>Terms</Text>
                <Text style={tw("text-2xs font-normal text-neutral-500 mt-1")}>{data.metadata.terms}</Text>
              </View>
            )}
            {/* Notes */}
            {data.metadata.notes && (
              <View style={tw("flex flex-col gap-0.5 p-4 border-t border-borderColor bg-background")}>
                <Text style={tw("text-white text-sm")}>Notes</Text>
                <Text style={tw("text-2xs font-normal text-neutral-500 mt-1")}>{data.metadata.notes}</Text>
              </View>
            )}
          </View>

          {/* Pricing */}
          <View style={tw("flex flex-col w-1/2 bg-background")}>
            {/* Signature */}
            {data.companyDetails.signature && (
              <View style={tw("flex flex-col items-end border-b border-borderColor bg-background")}>
                <Image
                  style={{
                    aspectRatio: 1 / 1,
                    ...tw("h-24 w-24 object-cover border-l border-borderColor"),
                  }}
                  src={data.companyDetails.signature}
                />
              </View>
            )}
            <View style={tw("flex flex-col gap-1 p-4 bg-background")}>
              <View style={tw("flex flex-row items-center justify-between")}>
                <Text style={tw("text-2xs text-neutral-500")}>Subtotal</Text>
                <Text style={tw("text-2xs tracking-tight text-neutral-400 leading-[10px]")}>
                  {formatCurrencyText(data.invoiceDetails.currency, subtotal)}
                </Text>
              </View>
              {/* Billing Details */}
              {data.invoiceDetails.billingDetails.map((billingDetail, index) => {
                if (billingDetail.type === "percentage") {
                  return (
                    <View key={index} style={tw("flex flex-row items-center justify-between")}>
                      <Text style={tw("text-2xs text-neutral-500")}>{billingDetail.label}</Text>
                      <Text style={tw("text-2xs tracking-tight text-neutral-400 leading-[10px]")}>
                        {billingDetail.value} %
                      </Text>
                    </View>
                  );
                }

                return (
                  <View key={index} style={tw("flex flex-row items-center justify-between")}>
                    <Text style={tw("text-2xs text-neutral-500")}>{billingDetail.label}</Text>
                    <Text style={tw("text-2xs tracking-tight text-neutral-400 leading-[10px]")}>
                      {formatCurrencyText(data.invoiceDetails.currency, billingDetail.value)}
                    </Text>
                  </View>
                );
              })}
            </View>
            <View style={tw("flex flex-row items-center justify-between border-t border-borderColor p-4 bg-background")}>
              <Text style={tw("text-xs text-neutral-500")}>Total</Text>
              <Text style={tw("text-lg leading-[16px] tracking-tight text-white")}>
                {formatCurrencyText(data.invoiceDetails.currency, total)}
              </Text>
            </View>
            <View style={tw("flex flex-col gap-0.5 p-4 border-t border-borderColor bg-background")}>
              <Text style={tw("text-3xs font-normal text-neutral-500")}>Invoice Total (in words)</Text>
              <Text style={tw("text-2xs font-normal text-neutral-300")}>{toWords(total)}</Text>
            </View>
          </View>
        </View>
      </Page>
    </Document>
  );
};