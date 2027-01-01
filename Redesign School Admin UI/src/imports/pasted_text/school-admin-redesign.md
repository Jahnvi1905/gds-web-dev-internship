GDS Control Hub – State Admin Panel UI Redesign
Project Context

I am building a school ranking and media approval platform called Global Discovery Schools (GDS).

There are 3 user roles:

1. Super Admin
Approves/rejects media submitted by schools.
Gives rankings to schools.
Manages all states.
Manages State Admins.
Controls platform-wide analytics.
2. State Admin
Manages schools within their assigned state.
Can add/edit schools.
Can view district-wise and city-wise school performance.
Reviews media before it reaches Super Admin.
Tracks rankings and reports for their state.
Can upload approved media to social media.
Can delete uploaded records after publishing.
3. School Admin
Uploads activities, photos, videos and achievements.
Views rankings and reports.
Receives recommendations and notifications.
Important Goal

I already have School Admin pages designed.

I want to completely redesign all School Admin pages and convert them into the exact visual style of the Super Admin Dashboard.

Use the Super Admin Dashboard as the master design system.

Everything should look like it belongs to the same product.

Technology Stack

Frontend Stack:

React 19
Vite
JavaScript (.jsx)
React Router DOM
Tailwind CSS v4
React Icons
Recharts
Radix UI
shadcn/ui
Theme System (Must Follow)

Use these exact design tokens and theme variables from the project documentation.

Dark Theme (Primary)

Background:

#090D1A

Primary:

#2563EB

Success:

#10B981

Warning:

#F59E0B

Danger:

#EF4444

Platinum:

#8B5CF6

Gold:

#F59E0B

Silver:

#94A3B8

Bronze:

#F97316

Typography:

Inter

Cards:

rgba(255,255,255,0.04)

Borders:

rgba(255,255,255,0.08)
Design Style

Use exactly the same style as the Super Admin dashboard:

Visual Language
Dark premium dashboard
Glassmorphism cards
Soft borders
Blue active states
Blue glow accents
Consistent card spacing
Rounded corners (16px–20px)
Modern enterprise SaaS UI
Clean data visualization
Minimal shadows
Professional admin portal
Sidebar Redesign

Replace current School Admin sidebar completely.

Use the same sidebar structure and styling as the Super Admin dashboard.

Sidebar Styling
Background: #090D1A
Active menu item:
Blue pill background
Left accent
Hover effect
Soft white overlay
Icons from React Icons
Same spacing and typography as Super Admin
Sidebar Menu

Dashboard

Schools

Districts

Uploads

Media Approval

Rankings

Reports

Recommendations

Notifications

Settings

Navbar Redesign

Use Super Admin navbar style.

Include:

Left

Page Title

Page Subtitle

Center

Search bar

Right

Notification Bell

Profile Avatar

User Name

Dropdown Arrow

Page Redesign Requirements

Redesign all existing School Admin pages into Super Admin theme.

1. Dashboard

Keep existing functionality but redesign UI.

Include:

Top Cards
Total Schools
Active Schools
Pending Approvals
Rank Score
Sections
District Performance
Top Schools
Recent Submissions
Submission Flow
Quick Actions

Use Super Admin style cards.

2. Schools Page

Transform into enterprise data page.

Include:

Metrics
Total Students
Total Teachers
Achievements
Uploaded Activities
School Profile Card
School Photo
School Details
Contact Information
Performance Summary

Progress bars

Rank

Score

Achievements

3. Districts Page

Use same style as Super Admin analytics.

Include:

Metrics
Total Districts
Total Schools
Active Schools
Average Rank
Components

District Table

Top Performing Districts

District Ranking Cards

Performance Trend Chart

Activity Summary

4. Uploads Page

Convert into modern media management panel.

Tabs:

Photos
Videos
Activities
Achievements

Features:

Drag and Drop Upload
Upload Guidelines
Upload Stats
Media Grid
Approval Status Badges

Use same card style as Super Admin.

5. Media Approval Page

Redesign exactly like Super Admin media approval table.

Include:

Stats
Total
Approved
Pending
Rejected
Sent Back
Features

Filters

Search

Table

Status Badges

Actions

Pagination

6. Rankings Page

Premium analytics dashboard.

Include:

Cards

Current Rank

Score

Position

Best Rank

Components

Rank Trend Chart

Score Breakdown

District Comparison

Badges & Achievements

7. Reports Page

Analytics-focused design.

Include:

KPIs

Total Submissions

Approved

Pending

Rejected

Charts

Submission Trend

Approval Rate

Activity Type Breakdown

Monthly Performance

Insights

Performance Suggestions

Achievements Summary

8. Recommendations Page

Premium recommendation center.

Include:

Cards

Performance Score

Current Rank

Rank Improvement Potential

Priority Areas

Sections

Expert Feedback Table

Previous Recommendations

Recommended Actions

Support Panel

9. Notifications Page

Use Super Admin notification center style.

Include:

Features

Search

Filter

Mark All Read

Unread Count

Notification Cards

Status Labels

Timestamps

10. Settings Page

Redesign using Super Admin settings layout.

Tabs:

Profile
Password
Appearance
Notifications
Brand Settings
Social Media API
Security

Use clean enterprise forms.

State Admin Specific Features

Add dedicated State Admin functionality.

Dashboard
State Overview
Total Schools
District-wise Schools
New School Requests
Pending Media
State Ranking
Schools

Filter by:

Platinum
Gold
Silver
Bronze
No Rank
Inactive
Media Approval

Workflow:

School Upload
→ State Admin Review
→ Super Admin Review
→ Approved for Social Media

Social Media Publishing

After approval:

Upload to Instagram
Upload to Facebook
Upload to YouTube
Upload to LinkedIn

Show publishing status.

Allow State Admin to remove published records.

UX Requirements
Fully responsive
Mobile drawer sidebar
Tablet optimized
Smooth hover animations
Loading skeletons
Empty states
Modern tables
Search everywhere
Consistent spacing
Accessibility friendly
Final Output

Create a complete React + Vite frontend for the State Admin Panel using:

React
Tailwind CSS v4
React Router DOM
React Icons
Recharts
Radix UI
shadcn/ui

Redesign all pages to match the Super Admin Dashboard design language exactly.

Use the attached Super Admin dashboard as the design reference and transform every School Admin page into that same premium dark enterprise UI system.