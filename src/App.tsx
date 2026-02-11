import { GitHubBanner, Refine } from "@refinedev/core";
import { DevtoolsPanel, DevtoolsProvider } from "@refinedev/devtools";
import { RefineKbar, RefineKbarProvider } from "@refinedev/kbar";

import routerProvider, {
  DocumentTitleHandler,
  UnsavedChangesNotifier,
} from "@refinedev/react-router";
import { BrowserRouter, Outlet, Route, Routes } from "react-router";
import "./App.css";
import { Toaster } from "./components/refine-ui/notification/toaster";
import { useNotificationProvider } from "./components/refine-ui/notification/use-notification-provider";
import { ThemeProvider } from "./components/refine-ui/theme/theme-provider";
import { dataProvider } from "./providers/data";
import Dashboard from "./pages/Dashboard";
import { Book, Home, List } from "lucide-react";
import { Layout } from "./components/refine-ui/layout/layout";
import SubjectList from "./pages/subject/List";
import SubjectCreate from "./pages/subject/Create";

function App() {
  return (
    <BrowserRouter>

      <RefineKbarProvider>
        <ThemeProvider>
          <DevtoolsProvider>
            {/* (1) Start refinenya bro */}
            <Refine
              dataProvider={dataProvider}
              notificationProvider={useNotificationProvider()}
              routerProvider={routerProvider}
              options={{
                syncWithLocation: true,
                warnWhenUnsavedChanges: true,
                projectId: "YBJ4vS-rwtsPq-LkSAtn",
              }}
              resources={[
                {
                  name: 'dashboard',
                  list: '/',
                  meta: { label: 'Home', icon: <Home /> }
                },
                {
                  name: 'subject',
                  list: '/subjects',
                  create: '/subjects/create',
                  meta: { label: 'Subject', icon: <Book /> }
                }
              ]}
            >
              {/* (2) rutenya guys */}
              <Routes>
                <Route element={<Layout><Outlet /></Layout>}>
                  {/*  */}
                  <Route path="/" element={<Dashboard />} />
                  <Route path="subjects">
                    <Route index element={<SubjectList />} />
                    <Route path="create" element={<SubjectCreate />} />
                  </Route>
                </Route>
                {/*  */}
              </Routes>
              {/* (2) okey */}
              <Toaster />
              <RefineKbar />
              <UnsavedChangesNotifier />
              <DocumentTitleHandler />
            </Refine>
            {/* (1) Refinenya berhenti di sini */}
            <DevtoolsPanel />
          </DevtoolsProvider>
        </ThemeProvider>
      </RefineKbarProvider>
    </BrowserRouter>
  );
}

export default App;
