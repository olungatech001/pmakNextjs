import "../../css/bootstrap.css";
import "../../css/styles.css";
import "@fortawesome/fontawesome-free/css/all.css";
import AppWrapper from "./components/AppWrapper";

export const metadata = {
  title: 'Home | PMAK KENYA LIMITED',
  description: 'PMAK Kenya Limited: Empowering Governance Through IT Solutions. We provide expert consultancy, training, research, and performance management systems for the public and private sectors in Kenya.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AppWrapper>
          {children}
        </AppWrapper>
      </body>
    </html>
  );
}