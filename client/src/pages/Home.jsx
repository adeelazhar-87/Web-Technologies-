import { Card } from "../components/Layout";
export default function Home() {
  return <><h1>Welcome to Mobile Hub</h1><div className="grid"><Card title="Phones">Latest models.</Card><Card>Card shown with the default title.</Card></div></>;
}
export function NotFound() { return <><h1>404 - Page not found</h1><a href="/">Back to Home</a></>; }
