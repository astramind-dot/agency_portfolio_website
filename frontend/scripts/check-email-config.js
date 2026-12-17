#!/usr/bin/env node

/**
 * Email Configuration Checker
 * Verifies that all required SMTP environment variables are set
 */

const chalk = require('chalk');
const fs = require('fs');
const path = require('path');

console.log(chalk.bold.cyan('\n📧 Email Configuration Checker\n'));

// Load environment variables
require('dotenv').config({ path: path.join(__dirname, '..', '.env.local') });

const checks = [
  {
    name: 'SMTP Provider',
    required: true,
    vars: ['SMTP_SERVICE', 'SMTP_HOST'],
    check: () => process.env.SMTP_SERVICE || process.env.SMTP_HOST,
    message: 'Set SMTP_SERVICE (e.g., "gmail") or SMTP_HOST'
  },
  {
    name: 'SMTP User',
    required: true,
    vars: ['SMTP_USER'],
    check: () => process.env.SMTP_USER,
    message: 'Set SMTP_USER to your email username'
  },
  {
    name: 'SMTP Password',
    required: true,
    vars: ['SMTP_PASS'],
    check: () => process.env.SMTP_PASS,
    message: 'Set SMTP_PASS to your email password/app-password'
  },
  {
    name: 'From Email',
    required: false,
    vars: ['SMTP_FROM_EMAIL'],
    check: () => process.env.SMTP_FROM_EMAIL,
    message: 'Optional: Set SMTP_FROM_EMAIL (defaults to SMTP_USER)'
  },
  {
    name: 'Receiver Email',
    required: true,
    vars: ['CONTACT_RECEIVER_EMAIL', 'ADMIN_EMAIL'],
    check: () => process.env.CONTACT_RECEIVER_EMAIL || process.env.ADMIN_EMAIL,
    message: 'Set CONTACT_RECEIVER_EMAIL or ADMIN_EMAIL'
  },
  {
    name: 'MongoDB Connection',
    required: true,
    vars: ['MONGODB_URI'],
    check: () => process.env.MONGODB_URI,
    message: 'Set MONGODB_URI for inquiry storage'
  },
  {
    name: 'Email Templates',
    required: true,
    vars: [],
    check: () => {
      const adminTemplate = path.join(__dirname, '..', 'src', 'emails', 'inquiry-admin.ejs');
      const confirmTemplate = path.join(__dirname, '..', 'src', 'emails', 'inquiry-confirmation.ejs');
      return fs.existsSync(adminTemplate) && fs.existsSync(confirmTemplate);
    },
    message: 'Email templates should exist in src/emails/'
  }
];

let allPassed = true;
let criticalFailed = false;

checks.forEach(check => {
  const passed = check.check();
  const symbol = passed ? chalk.green('✓') : (check.required ? chalk.red('✗') : chalk.yellow('⚠'));
  const status = passed ? chalk.green('OK') : (check.required ? chalk.red('MISSING') : chalk.yellow('OPTIONAL'));
  
  console.log(`${symbol} ${chalk.bold(check.name)}: ${status}`);
  
  if (!passed) {
    console.log(`  ${chalk.gray('→')} ${check.message}`);
    if (check.vars.length > 0) {
      console.log(`  ${chalk.gray('→')} Environment variable(s): ${chalk.cyan(check.vars.join(', '))}`);
    }
    if (check.required) {
      criticalFailed = true;
    }
    allPassed = false;
  }
});

console.log('');

if (criticalFailed) {
  console.log(chalk.red.bold('❌ Critical configuration missing!'));
  console.log(chalk.yellow('\nTo fix:'));
  console.log('1. Copy .env.local.example to .env.local (if not done)');
  console.log('2. Fill in required SMTP credentials');
  console.log('3. Run this script again to verify\n');
  console.log(chalk.cyan('See EMAIL_SETUP_GUIDE.md for detailed instructions.\n'));
  process.exit(1);
} else if (!allPassed) {
  console.log(chalk.yellow.bold('⚠️  Some optional settings missing'));
  console.log(chalk.gray('The email system will work, but consider setting optional values.\n'));
  process.exit(0);
} else {
  console.log(chalk.green.bold('✅ All email configuration checks passed!'));
  console.log(chalk.gray('Your contact form is ready to send emails.\n'));
  
  // Show configuration summary
  console.log(chalk.bold('Configuration Summary:'));
  console.log(chalk.gray('─────────────────────────────'));
  console.log(`SMTP Provider: ${chalk.cyan(process.env.SMTP_SERVICE || process.env.SMTP_HOST || 'N/A')}`);
  console.log(`SMTP User: ${chalk.cyan(process.env.SMTP_USER || 'N/A')}`);
  console.log(`From Email: ${chalk.cyan(process.env.SMTP_FROM_EMAIL || process.env.SMTP_USER || 'N/A')}`);
  console.log(`Receiver Email: ${chalk.cyan(process.env.CONTACT_RECEIVER_EMAIL || process.env.ADMIN_EMAIL || 'N/A')}`);
  console.log(`Send Confirmation: ${chalk.cyan(process.env.SEND_CONFIRMATION_EMAIL !== 'false' ? 'Yes' : 'No')}`);
  console.log('');
  
  process.exit(0);
}
