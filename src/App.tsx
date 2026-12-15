import React from "react";
import { Routes, Route } from "react-router-dom";
import { AppProvider } from "@/context/AppContext";
import { Layout } from "@/components/layout/Navbar";
import { Index } from "@/pages/Home";
import { TreatmentsPage } from "@/pages/TreatmentsPage";
import { TreatmentDetailPage } from "@/pages/TreatmentDetailPage";
import { BookingPage } from "@/pages/BookingPage";
import { SkinQuizPage } from "@/pages/SkinQuizPage";
import { ExpertsPage } from "@/pages/ExpertsPage";
import { JournalPage, ArticleDetailPage } from "@/pages/JournalPage";
import { AboutPage, ContactPage } from "@/pages/AboutContactPages";
import { CustomerDashboard } from "@/pages/CustomerDashboard";
import { AdminDashboard } from "@/pages/AdminDashboard";
import { TherapistDashboard } from "@/pages/TherapistDashboard";
import { Toaster } from "@/components/ui/sonner";

export function App() {
  return (
    <AppProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/treatments" element={<TreatmentsPage />} />
          <Route path="/treatments/:slug" element={<TreatmentDetailPage />} />
          <Route path="/book" element={<BookingPage />} />
          <Route path="/skin-quiz" element={<SkinQuizPage />} />
          <Route path="/experts" element={<ExpertsPage />} />
          <Route path="/journal" element={<JournalPage />} />
          <Route path="/journal/:slug" element={<ArticleDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/customer/dashboard" element={<CustomerDashboard />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/therapist/dashboard" element={<TherapistDashboard />} />
        </Routes>
      </Layout>
      <Toaster position="top-right" richColors />
    </AppProvider>
  );
}

export default App;
