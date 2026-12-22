import Layout from "./Layout";
import AiPage from "./pages/AiPage";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import RagPage from "./pages/RagPage";
import { useBackendHealth } from "./health";
import { usePath } from "./router";

export default function App() {
  const path = usePath();
  // One health check per visit, shared by every page.
  const health = useBackendHealth();

  let page;
  if (path === "/") page = <HomePage />;
  else if (path === "/ai") page = <AiPage />;
  else if (path === "/ai/rag") page = <RagPage connected={health === "connected"} />;
  else page = <NotFoundPage />;

  return (
    <Layout path={path} health={health}>
      {page}
    </Layout>
  );
}
