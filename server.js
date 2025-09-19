// Legal Expert System Server
const express = require('express');
const { exec } = require('child_process');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Configuration for SWI-Prolog path
// Update this path to match your SWI-Prolog installation location
const PROLOG_PATH = process.env.PROLOG_PATH || 'C:\\Program Files\\swipl\\bin\\swipl.exe';
// Fallback to command if path doesn't exist
const usePrologCommand = fs.existsSync(PROLOG_PATH) ? 
    `"${PROLOG_PATH}"` : 'swipl';

// Middleware
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// API endpoint for legal advice
app.post('/api/legal-advice', (req, res) => {
    const { situation } = req.body;
    
    if (!situation) {
        return res.status(400).json({ error: 'Legal situation is required' });
    }

    // Parse the situation string into an array of facts
    const facts = situation.split(',').map(fact => fact.trim());
    
    // Create a temporary Prolog query file
    const queryFile = path.join(__dirname, 'temp_query.pl');
    const kbPath = path.join(__dirname, 'legal_kb.pl').replace(/\\/g, '/');
    const queryContent = `
:- consult('${kbPath}').

:- initialization(main).

main :-
    findall(Conclusion, (applicable_rule([${facts.map(f => `'${f}'`).join(', ')}], Conclusion)), Conclusions),
    (Conclusions = [] -> 
        write('NO_RULES_APPLY')
    ;
        write('RULES:'), nl,
        print_list(Conclusions)
    ),
    halt.

print_list([]).
print_list([H|T]) :-
    write(H), nl,
    print_list(T).
`;

    fs.writeFileSync(queryFile, queryContent);

    // Execute the Prolog query
    // For demo purposes, we'll simulate the Prolog response if SWI-Prolog is not installed
    try {
        exec(`${usePrologCommand} -q -f ${queryFile}`, (error, stdout, stderr) => {
            // Clean up the temporary file
            try {
                fs.unlinkSync(queryFile);
            } catch (unlinkError) {
                console.error('Error deleting temporary file:', unlinkError);
            }

            if (error) {
                console.error(`Prolog execution error: ${error.message}`);
                // Fallback to simulated response
                return handleSimulatedResponse(facts, res);
            }

            if (stderr) {
                console.error(`Prolog stderr: ${stderr}`);
            }

            // Parse the Prolog output
            const output = stdout.trim();
            let rules = [];
            let advice = '';

            if (output === 'NO_RULES_APPLY') {
                advice = 'No specific legal rules apply to this situation.';
            } else {
                const lines = output.split('\n');
                // Skip the 'RULES:' line
                rules = lines.slice(1);
                
                // Generate advice based on the rules
                advice = generateAdvice(rules, facts);
            }

            res.json({
                rules,
                advice
            });
        });
    } catch (execError) {
        console.error('Error executing Prolog command:', execError);
        // Clean up the temporary file if it exists
        try {
            if (fs.existsSync(queryFile)) {
                fs.unlinkSync(queryFile);
            }
        } catch (cleanupError) {
            console.error('Error during cleanup:', cleanupError);
        }
        // Fallback to simulated response
        return handleSimulatedResponse(facts, res);
    }
});

// Generate legal advice based on the applicable rules
function generateAdvice(rules, facts) {
    if (rules.length === 0) {
        return 'No specific legal rules apply to this situation.';
    }

    // Categorize the rules
    const categories = {
        criminal: rules.filter(r => r.includes('criminal') || r.includes('theft') || r.includes('assault') || r.includes('murder')),
        civil: rules.filter(r => r.includes('civil') || r.includes('contract') || r.includes('negligence')),
        family: rules.filter(r => r.includes('family') || r.includes('divorce') || r.includes('custody')),
        property: rules.filter(r => r.includes('property') || r.includes('landlord') || r.includes('zoning'))
    };

    let advice = 'Based on the information provided, ';

    // Add category-specific advice
    if (categories.criminal.length > 0) {
        advice += 'this appears to be a criminal matter. ';
        
        if (rules.includes('juvenile_case')) {
            advice += 'Since it involves a juvenile, special juvenile court procedures would apply. ';
        }
        
        if (rules.includes('petty_theft')) {
            advice += 'This would likely be classified as petty theft, which typically carries lesser penalties. ';
        } else if (rules.includes('grand_theft')) {
            advice += 'This would likely be classified as grand theft, which carries more severe penalties. ';
        }
        
        if (rules.includes('aggravated_assault')) {
            advice += 'The presence of a weapon elevates this to aggravated assault, which carries significant penalties. ';
        }
    }

    if (categories.civil.length > 0) {
        advice += 'this appears to be a civil matter. ';
        
        if (rules.includes('enforceable_contract')) {
            advice += 'With a written contract, you likely have an enforceable agreement. ';
        } else if (rules.includes('statute_of_frauds_issue')) {
            advice += 'Without a written contract, you may face issues under the Statute of Frauds. ';
        }
        
        if (rules.includes('negligence_liability')) {
            advice += 'The elements of negligence appear to be present, suggesting potential liability. ';
        }
    }

    if (categories.family.length > 0) {
        advice += 'this appears to be a family law matter. ';
        
        if (rules.includes('child_custody_consideration')) {
            advice += 'Child custody will be a key consideration, with courts focusing on the best interests of the child. ';
        }
        
        if (rules.includes('asset_division_required')) {
            advice += 'Division of shared assets will be required, typically following equitable distribution principles. ';
        }
    }

    if (categories.property.length > 0) {
        advice += 'this appears to be a property law matter. ';
        
        if (rules.includes('title_evidence')) {
            advice += 'A written deed provides strong evidence of title ownership. ';
        }
        
        if (rules.includes('eviction_possible')) {
            advice += 'Given the lease violation, eviction proceedings may be possible, subject to local tenant protection laws. ';
        }
    }

    advice += 'Please consult with a qualified attorney for specific legal advice tailored to your situation.';

    return advice;
}

// Function to handle simulated responses when Prolog is not available
function handleSimulatedResponse(facts, res) {
    console.log('Using simulated response for facts:', facts);
    
    // Simulate rules based on the facts provided
    const simulatedRules = [];
    let advice = '';
    
    // Check for criminal law facts
    if (facts.includes('theft')) {
        simulatedRules.push('criminal_case');
        if (facts.includes('underage')) {
            simulatedRules.push('juvenile_case');
        }
        if (facts.includes('value_under_500')) {
            simulatedRules.push('petty_theft');
        } else if (facts.includes('value_over_500')) {
            simulatedRules.push('grand_theft');
        }
    }
    
    if (facts.includes('assault')) {
        simulatedRules.push('criminal_case');
        if (facts.includes('underage')) {
            simulatedRules.push('juvenile_case');
        }
        if (facts.includes('weapon')) {
            simulatedRules.push('aggravated_assault');
        } else if (facts.includes('no_weapon')) {
            simulatedRules.push('simple_assault');
        }
    }
    
    // Check for civil law facts
    if (facts.includes('contract_breach')) {
        simulatedRules.push('civil_case');
        if (facts.includes('written_contract')) {
            simulatedRules.push('enforceable_contract');
        } else if (facts.includes('no_written_contract')) {
            simulatedRules.push('statute_of_frauds_issue');
        }
    }
    
    // Generate advice based on the simulated rules
    advice = generateAdvice(simulatedRules, facts);
    
    // Return the simulated response
    res.json({
        rules: simulatedRules,
        advice: advice,
        note: "This is a simulated response as Prolog integration is not available."
    });
}

// Start the server
app.listen(PORT, () => {
    console.log(`Legal Expert System server running on port ${PORT}`);
});