import "./globals.css";

export const metadata = {
  title: "Junior Doctors' Clinic",
  description: "Our casebook",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
