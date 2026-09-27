import React from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';

// Layouts
import { PublicLayout } from '../layouts/PublicLayout';
import { AppShell } from '../layouts/AppShell';

// Public Pages
import { LandingPage } from '../pages/public/LandingPage';
import { FeaturesPage } from '../pages/public/FeaturesPage';
import { PricingPage } from '../pages/public/PricingPage';
import { AboutPage, ContactPage } from '../pages/public/AboutContactPages';
import { LoginPage, SignupPage } from '../pages/auth/AuthPages';
import { OnboardingPage } from '../pages/auth/OnboardingPage';

// App Pages
import { DashboardPage } from '../pages/app/DashboardPage';
import { DiscoveryPage } from '../pages/app/DiscoveryPage';
import { LeadsPage } from '../pages/app/LeadsPage';
import { LeadDetailPage } from '../pages/app/LeadDetailPage';
import { ConversationsPage } from '../pages/app/ConversationsPage';
import { ProposalsPage } from '../pages/app/ProposalsPage';
import { ProposalDetailPage } from '../pages/app/ProposalDetailPage';
import { ReportsPage } from '../pages/app/ReportsPage';
import { AnalyticsPage } from '../pages/app/AnalyticsPage';
import { EmployeesPage, EmployeeDetailPage } from '../pages/app/EmployeesPages';
import { RecruitmentPage, RecruitmentDetailPage } from '../pages/app/RecruitmentPages';
import { CreditsPage, BillingPage } from '../pages/app/CreditsAndBillingPages';
import { SettingsPage } from '../pages/app/SettingsPage';
import { NotificationsPage } from '../pages/app/NotificationsPage';

// Employee Portal Pages
import {
  EmployeeDashboardPage,
  EmployeeTasksPage,
  EmployeePerformancePage,
} from '../pages/employee/EmployeePortalPages';

export const router = createBrowserRouter([
  // Public routes
  {
    path: '/',
    element: <PublicLayout />,
    children: [
      { index: true, element: <LandingPage /> },
      { path: 'features', element: <FeaturesPage /> },
      { path: 'pricing', element: <PricingPage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'login', element: <LoginPage /> },
      { path: 'signup', element: <SignupPage /> },
    ],
  },
  {
    path: '/onboarding',
    element: <OnboardingPage />,
  },

  // Main Application routes
  {
    path: '/app',
    element: <AppShell />,
    children: [
      { index: true, element: <Navigate to="/app/dashboard" replace /> },
      { path: 'dashboard', element: <DashboardPage /> },
      { path: 'leads', element: <LeadsPage /> },
      { path: 'leads/:leadId', element: <LeadDetailPage /> },
      { path: 'discovery', element: <DiscoveryPage /> },
      { path: 'conversations', element: <ConversationsPage /> },
      { path: 'conversations/:conversationId', element: <ConversationsPage /> },
      { path: 'proposals', element: <ProposalsPage /> },
      { path: 'proposals/:proposalId', element: <ProposalDetailPage /> },
      { path: 'reports', element: <ReportsPage /> },
      { path: 'analytics', element: <AnalyticsPage /> },
      { path: 'employees', element: <EmployeesPage /> },
      { path: 'employees/:employeeId', element: <EmployeeDetailPage /> },
      { path: 'recruitment', element: <RecruitmentPage /> },
      { path: 'recruitment/:jobId', element: <RecruitmentDetailPage /> },
      { path: 'candidates/:candidateId', element: <RecruitmentDetailPage /> },
      { path: 'credits', element: <CreditsPage /> },
      { path: 'billing', element: <BillingPage /> },
      { path: 'settings', element: <SettingsPage /> },
      { path: 'settings/:section', element: <SettingsPage /> },
      { path: 'notifications', element: <NotificationsPage /> },
    ],
  },

  // Employee Portal routes
  {
    path: '/employee',
    element: <AppShell />,
    children: [
      { index: true, element: <Navigate to="/employee/dashboard" replace /> },
      { path: 'dashboard', element: <EmployeeDashboardPage /> },
      { path: 'leads', element: <LeadsPage /> },
      { path: 'leads/:leadId', element: <LeadDetailPage /> },
      { path: 'conversations', element: <ConversationsPage /> },
      { path: 'tasks', element: <EmployeeTasksPage /> },
      { path: 'performance', element: <EmployeePerformancePage /> },
      { path: 'profile', element: <SettingsPage /> },
    ],
  },

  // Catch-all fallback
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
]);
