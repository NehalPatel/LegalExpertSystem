% Legal Expert System Knowledge Base

% Define operators
:- op(500, xfy, and).
:- op(400, xfy, or).

% Legal rule format: rule(Condition, Conclusion).
% Conditions can be simple or compound (using and/or)

% Criminal Law Rules
rule(theft, criminal_case).
rule(assault, criminal_case).
rule(fraud, criminal_case).
rule(murder, criminal_case).

rule(theft and underage, juvenile_case).
rule(assault and underage, juvenile_case).

rule(theft and value_under_500, petty_theft).
rule(theft and value_over_500, grand_theft).

rule(assault and weapon, aggravated_assault).
rule(assault and no_weapon, simple_assault).

% Civil Law Rules
rule(contract_breach, civil_case).
rule(negligence, civil_case).
rule(property_damage, civil_case).

rule(contract_breach and written_contract, enforceable_contract).
rule(contract_breach and no_written_contract, statute_of_frauds_issue).

rule(negligence and duty_of_care and breach_of_duty and causation and damages, negligence_liability).

% Family Law Rules
rule(divorce, family_case).
rule(child_custody, family_case).
rule(adoption, family_case).

rule(divorce and children, child_custody_consideration).
rule(divorce and shared_assets, asset_division_required).

% Property Law Rules
rule(property_dispute, property_case).
rule(landlord_tenant, property_case).
rule(zoning_issue, property_case).

rule(property_dispute and written_deed, title_evidence).
rule(landlord_tenant and lease_violation, eviction_possible).

% Inference engine predicates
applicable_rule(Situation, Conclusion) :-
    rule(Condition, Conclusion),
    evaluate_condition(Condition, Situation).

evaluate_condition(Condition1 and Condition2, Situation) :-
    evaluate_condition(Condition1, Situation),
    evaluate_condition(Condition2, Situation).

evaluate_condition(Condition1 or Condition2, Situation) :-
    (evaluate_condition(Condition1, Situation);
     evaluate_condition(Condition2, Situation)).

evaluate_condition(Condition, Situation) :-
    member(Condition, Situation).

% Query predicates
legal_advice(Situation, Advice) :-
    findall(Conclusion, applicable_rule(Situation, Conclusion), Conclusions),
    format_advice(Conclusions, Advice).

format_advice([], "No specific legal rules apply to this situation.").
format_advice(Conclusions, Advice) :-
    atomic_list_concat(['Based on the information provided, the following legal conclusions apply: ', Conclusions], Advice).

% Helper predicates for the web interface
parse_situation(Input, Situation) :-
    split_string(Input, ",", " ", SituationStrings),
    maplist(atom_string, Situation, SituationStrings).

% Example query:
% ?- legal_advice([theft, underage], Advice).
% Advice = "Based on the information provided, the following legal conclusions apply: [criminal_case, juvenile_case]"