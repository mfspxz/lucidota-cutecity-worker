-- Cute City D1 Database Schema Census
-- Generated via d1-query.py against deployed database
-- Database: 57bcfe89-764c-4a93-b7fb-91f5fe4d8245
-- Account: 243aabef9144fd3b8dd334cb19319e75

-- =====================================================================
-- TABLES (12 total)
-- =====================================================================

-- Table: _cf_KV (Cloudflare KV system table)
CREATE TABLE _cf_KV (
        key TEXT PRIMARY KEY,
        value BLOB
      ) WITHOUT ROWID;

-- Table: audit_events
CREATE TABLE `audit_events` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`actor_email` text NOT NULL,
	`action` text NOT NULL,
	`target` text NOT NULL,
	`snapshot` text DEFAULT '' NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Table: d1_migrations
CREATE TABLE d1_migrations(
		id         INTEGER PRIMARY KEY AUTOINCREMENT,
		name       TEXT UNIQUE,
		applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Table: district_overrides
CREATE TABLE `district_overrides` (
	`id` text PRIMARY KEY NOT NULL,
	`state` text NOT NULL,
	`name` text DEFAULT '' NOT NULL,
	`blurb` text DEFAULT '' NOT NULL,
	`href` text DEFAULT '' NOT NULL,
	`updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	`updated_by` text DEFAULT 'system' NOT NULL
);

-- Table: ledger
CREATE TABLE ledger (seq INTEGER PRIMARY KEY, ts TEXT NOT NULL, actor TEXT, device TEXT, chat TEXT, type TEXT, summary TEXT, detail TEXT, verdict TEXT, refs TEXT);

-- Table: newsletter_signups
CREATE TABLE `newsletter_signups` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`email` text NOT NULL,
	`source` text DEFAULT 'miss-information-boots' NOT NULL,
	`consent_version` text DEFAULT '2026-08-05-launch' NOT NULL,
	`consented_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	`status` text DEFAULT 'subscribed' NOT NULL
);

-- Table: newsletter_tokens
CREATE TABLE `newsletter_tokens` (
	`email` text PRIMARY KEY NOT NULL,
	`token` text NOT NULL,
	`updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Table: portfolio_projects
CREATE TABLE `portfolio_projects` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`slug` text NOT NULL,
	`title` text NOT NULL,
	`status` text DEFAULT 'LAB' NOT NULL,
	`visibility` text DEFAULT 'draft' NOT NULL,
	`summary` text DEFAULT '' NOT NULL,
	`problem` text DEFAULT '' NOT NULL,
	`approach` text DEFAULT '' NOT NULL,
	`what_was_built` text DEFAULT '' NOT NULL,
	`operator_role` text DEFAULT '' NOT NULL,
	`results` text DEFAULT '' NOT NULL,
	`limitations` text DEFAULT '' NOT NULL,
	`evidence_links` text DEFAULT '' NOT NULL,
	`source_url` text DEFAULT '' NOT NULL,
	`live_url` text DEFAULT '' NOT NULL,
	`tags` text DEFAULT '' NOT NULL,
	`client_permission` integer DEFAULT false NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	`updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Table: posts
CREATE TABLE `posts` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`slug` text NOT NULL,
	`title` text NOT NULL,
	`excerpt` text DEFAULT '' NOT NULL,
	`body` text DEFAULT '' NOT NULL,
	`tags` text DEFAULT '' NOT NULL,
	`status` text DEFAULT 'draft' NOT NULL,
	`cover_image` text DEFAULT '' NOT NULL,
	`cover_alt` text DEFAULT '' NOT NULL,
	`author` text DEFAULT 'Cute City' NOT NULL,
	`seo_title` text DEFAULT '' NOT NULL,
	`seo_description` text DEFAULT '' NOT NULL,
	`published_at` text,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	`updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Table: releases
CREATE TABLE `releases` (
	`platform` text PRIMARY KEY NOT NULL,
	`label` text NOT NULL,
	`state` text NOT NULL,
	`version` text DEFAULT '' NOT NULL,
	`download_url` text DEFAULT '' NOT NULL,
	`checksum_url` text DEFAULT '' NOT NULL,
	`signature_url` text DEFAULT '' NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`published` integer DEFAULT false NOT NULL,
	`updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	`updated_by` text DEFAULT 'system' NOT NULL
);

-- Table: site_settings
CREATE TABLE `site_settings` (
	`key` text PRIMARY KEY NOT NULL,
	`value` text NOT NULL,
	`updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	`updated_by` text DEFAULT 'system' NOT NULL
);

-- Table: sqlite_sequence (SQLite internal)
CREATE TABLE sqlite_sequence(name,seq);

-- =====================================================================
-- INDEXES (14 total: 8 user-defined, 6 auto-generated unique)
-- =====================================================================

-- Index: audit_events_created_at_idx
CREATE INDEX `audit_events_created_at_idx` ON `audit_events` (`created_at`);

-- Index: idx_ledger_ts
CREATE INDEX idx_ledger_ts ON ledger(ts);

-- Index: newsletter_signups_email_unique
CREATE UNIQUE INDEX `newsletter_signups_email_unique` ON `newsletter_signups` (`email`);

-- Index: newsletter_tokens_token_unique
CREATE UNIQUE INDEX `newsletter_tokens_token_unique` ON `newsletter_tokens` (`token`);

-- Index: portfolio_projects_slug_unique
CREATE UNIQUE INDEX `portfolio_projects_slug_unique` ON `portfolio_projects` (`slug`);

-- Index: portfolio_visibility_idx
CREATE INDEX `portfolio_visibility_idx` ON `portfolio_projects` (`visibility`,`sort_order`);

-- Index: posts_slug_unique
CREATE UNIQUE INDEX `posts_slug_unique` ON `posts` (`slug`);

-- Index: posts_status_published_idx
CREATE INDEX `posts_status_published_idx` ON `posts` (`status`,`published_at`);

-- Index: sqlite_autoindex_d1_migrations_1 (auto-generated for UNIQUE on name)
-- No explicit SQL (system-generated)

-- Index: sqlite_autoindex_district_overrides_1 (auto-generated for PRIMARY KEY on id)
-- No explicit SQL (system-generated)

-- Index: sqlite_autoindex_newsletter_tokens_1 (auto-generated for PRIMARY KEY on email)
-- No explicit SQL (system-generated)

-- Index: sqlite_autoindex_releases_1 (auto-generated for PRIMARY KEY on platform)
-- No explicit SQL (system-generated)

-- Index: sqlite_autoindex_site_settings_1 (auto-generated for PRIMARY KEY on key)
-- No explicit SQL (system-generated)

-- =====================================================================
-- SUMMARY
-- =====================================================================
-- Total tables: 12
-- Total user-defined indexes: 8
-- Total auto-generated indexes: 6
-- Total indexes: 14