# Email Fraud Detector

## Problem Statement

In the modern digital landscape, email phishing and fraud remain primary vectors for cyberattacks, credential theft, and financial loss. Users and organizations frequently receive deceptive emails that impersonate legitimate entities in an attempt to steal sensitive information. Identifying these fraudulent emails manually is challenging, error-prone, and time-consuming. There is a critical need for an automated, reliable system to evaluate email authenticity and protect users from malicious actors.

## Approach

This project will provide a reliable email fraud detection tool that leverages public APIs to analyze and score the legitimacy of incoming emails. Our approach consists of the following steps:

1. **Email Input & Parsing**: Accept raw email content (headers, body, sender information) as input and parse it into analyzable components.
2. **Data Extraction**: Extract critical metadata such as the sender's domain, originating IP addresses, embedded URLs, and text content.
3. **Public API Integration**: Utilize public threat intelligence and email validation APIs (e.g., Google Safe Browsing, VirusTotal, HaveIBeenPwned, etc.) to perform several checks:
   - Validate the sender's domain reputation and verify DNS authentication records (SPF, DKIM, DMARC).
   - Scan embedded URLs for known phishing or malware signatures.
   - Cross-reference sender addresses with known spam/fraud databases.
4. **Scoring & Reporting**: Aggregate the results from the various public APIs to generate a comprehensive risk score. The system will then output a clear, actionable report indicating whether the email is likely fraudulent and highlighting the specific red flags detected.
