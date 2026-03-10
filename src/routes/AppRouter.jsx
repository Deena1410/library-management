import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import DashboardPage from '../pages/DashboardPage';
import CatalogPage from '../pages/CatalogPage';
import AddBookPage from '../pages/AddBookPage';
import BorrowBookPage from '../pages/BorrowBookPage';
import ReturnBookPage from '../pages/ReturnBookPage';
import StudentRecordsPage from '../pages/StudentRecordsPage';
import ManageStudentsPage from '../pages/ManageStudentsPage';
import StudentFormPage from '../pages/StudentFormPage'; // new page for add/edit student
import IssuedBooksPage from '../pages/IssuedBooksPage';
import LateReturnsPage from '../pages/LateReturnsPage';
import ReportsPage from '../pages/ReportsPage';
import FAQPage from '../pages/FAQPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'dashboard', element: <DashboardPage /> },
      { path: 'catalog', element: <CatalogPage /> },
      { path: 'add-book', element: <AddBookPage /> },
      { path: 'edit-book/:id', element: <AddBookPage /> },
      { path: 'borrow', element: <BorrowBookPage /> },
      { path: 'return', element: <ReturnBookPage /> },
      { path: 'students', element: <StudentRecordsPage /> },
      { path: 'manage-students', element: <ManageStudentsPage /> },
      { path: 'manage-students/new', element: <StudentFormPage /> },
      { path: 'edit-student/:id', element: <StudentFormPage /> },
      { path: 'issued', element: <IssuedBooksPage /> },
      { path: 'late-returns', element: <LateReturnsPage /> },
      { path: 'reports', element: <ReportsPage /> },
      { path: 'faq', element: <FAQPage /> },
    ],
  },
]);

const AppRouter = () => <RouterProvider router={router} />;
export default AppRouter;