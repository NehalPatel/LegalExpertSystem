# Legal Expert System User Guide

## Overview

The Legal Expert System is a decision support tool that uses Prolog for logical reasoning about legal situations. It helps users navigate legal decision trees and provides preliminary legal analysis based on the facts provided.

## Getting Started

### Prerequisites

Before using the Legal Expert System, ensure you have:

1. **SWI-Prolog** installed (download from https://www.swi-prolog.org/download/stable)
2. **Node.js** installed (download from https://nodejs.org/)

### Installation

1. Clone or download the Legal Expert System repository
2. Open a terminal in the project directory
3. Run `npm install` to install the required dependencies
4. Start the server with `npm start`
5. Open your web browser and navigate to http://localhost:3000

## Using the System

### Entering Legal Situations

1. On the main page, you'll see a search box where you can enter your legal situation
2. Enter relevant facts separated by commas (e.g., "theft, underage, value_under_500")
3. Click "Get Advice" or press Enter to submit

### Understanding Results

The system will provide two main types of information:

1. **Applicable Rules**: Legal rules from the knowledge base that apply to your situation
2. **Legal Advice**: A summary of the legal implications based on the applicable rules

### Example Situations

The system includes several example situations you can try:

- **Petty Theft**: theft, value_under_500
- **Aggravated Assault**: assault, weapon
- **Contract Dispute**: contract_breach, written_contract
- **Divorce Case**: divorce, children, shared_assets

Click on any example card to automatically fill it in the search box.

## Available Legal Concepts

The system understands the following legal concepts:

### Criminal Law
- theft
- assault
- fraud
- murder
- underage
- value_under_500
- value_over_500
- weapon
- no_weapon

### Civil Law
- contract_breach
- negligence
- property_damage
- written_contract
- no_written_contract
- duty_of_care
- breach_of_duty
- causation
- damages

### Family Law
- divorce
- child_custody
- adoption
- children
- shared_assets

### Property Law
- property_dispute
- landlord_tenant
- zoning_issue
- written_deed
- lease_violation

## Limitations

Please note the following limitations:

1. This system provides general information, not legal advice
2. It has a limited knowledge base and may not cover all legal situations
3. The analysis is based solely on the facts provided
4. Always consult with a qualified attorney for specific legal advice

## Extending the System

### Adding New Legal Rules

To add new legal rules to the system:

1. Open the `legal_kb.pl` file
2. Add new rules following the format: `rule(Condition, Conclusion).`
3. Conditions can be simple or compound using `and`/`or`
4. Restart the server for changes to take effect

### Modifying the Web Interface

The web interface can be customized by editing:

- `public/index.html` for structure
- `public/style.css` for appearance
- `public/script.js` for behavior

## Troubleshooting

### Common Issues

1. **Server won't start**: Ensure Node.js is installed and `npm install` has been run
2. **Prolog errors**: Verify SWI-Prolog is installed and accessible from the command line
3. **No results returned**: Check that you're using recognized legal concepts from the list above

### Getting Help

If you encounter issues not covered in this guide, please:

1. Check the console for error messages
2. Verify all prerequisites are correctly installed
3. Ensure the syntax of your legal situation query is correct (comma-separated terms)