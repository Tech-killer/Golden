# Neonatal Resuscitation Protocol Flow - Complete Implementation

## Application Flow Chart Implementation

### Golden Minute Timer Sequence (Steps 1-8)
```
[Start] → Doctor taps "Baby Delivered — Start Golden Minute Timer"
    ↓
Step 1: [Position Newborn] - Place on warm surface/chest, dry immediately
    ↓
Step 2: [Maintain Warmth] - Cover with warm cloth
    ↓
Step 3: [Check Tone & Cry] → Decision: Breathing/Crying with Good Tone?
    ├─ YES → Skip to Step 21 (Stabilization)
    └─ NO → Continue to Step 4
    ↓
Step 4: [Open Airway] - Place in sniffing position
    ↓
Step 5: [Suction Mouth] - If secretions present
    ↓
Step 6: [Suction Nose] - If needed
    ↓
Step 7: [Dry & Stimulate] - Rub back/soles (~10 s)
    ↓
Step 8: [Check Spontaneous Breathing] → Decision: Spontaneous Breathing Now?
    ├─ YES → Skip to Step 21 (Stabilization)
    └─ NO → Continue to Step 9
```

### PPV Protocol Sequence (Steps 9-17)
```
Step 9: [Prepare PPV Equipment] - Bag-mask/T-piece setup
    ↓
Step 10: [Two-Hand Mask Seal] - Ensure airway seal
    ↓
Step 11: [Begin PPV] - 40–60 breaths/min
    ↓
Step 12: [Start 30-sec Timer] - Monitor timing
    ↓
Step 13: [Monitor Chest Rise] - Visual confirmation
    ↓
Step 14: [Check Heart Rate] → Decision: Heart Rate >100?
    ├─ YES → Skip to Step 21 (Stabilization)
    └─ NO → Continue to Step 15
    ↓
Step 15: [HR 60-100 Assessment] → Decision: Continue PPV or MR-SOPA?
    ├─ IMPROVED → Skip to Step 21 (Stabilization)
    └─ NO IMPROVEMENT → Continue to Step 16
    ↓
Step 16: [MR-SOPA Sequence] - Mask, Reposition, Suction, Open, Pressure, Airway
    ↓
Step 17: [Post-MR-SOPA Assessment] → Decision: Chest Rise Visible & HR Improving?
    ├─ YES → Skip to Step 21 (Stabilization)
    └─ NO (HR <60) → Continue to Step 22
```

### Compression & Epinephrine Protocol (Steps 22-25)
```
Step 22: [Chest Compressions + Ventilation] - 3:1 ratio, 60-second timer
    → Decision after 60s: Heart Rate >60?
    ├─ YES → Skip to Step 21 (Stabilization)
    └─ NO → Continue to Step 23
    ↓
Step 23: [Vascular Access + Epinephrine Prep] - Umbilical vein access
    ↓
Step 24: [Epinephrine Administration] - Give epinephrine ± volume
    ↓
Step 25: [Log & Reassess] - Record actions, reassess after 2 minutes
    → Decision: Baby's condition improved?
    ├─ YES → Go to Step 21 (Stabilization)
    └─ NO → Return to Step 22 (Repeat cycle)
```

### Final Stabilization (Step 21)
```
Step 21: [Stabilization & Routine Care]
    - Thermal regulation
    - Oxygen titration
    - Ongoing monitoring
    - Documentation
    ↓
[Protocol Complete] → Return to Home
```

## Key Decision Points & Skip Logic

### Skip to Step 21 (Stabilization) Triggers:
1. **Step 3**: Baby breathing/crying with good tone
2. **Step 8**: Spontaneous breathing established
3. **Step 14**: Heart rate >100 after PPV
4. **Step 15**: Improvement with PPV (HR 60-100 range)
5. **Step 17**: Good chest rise and HR improvement after MR-SOPA
6. **Step 22**: Heart rate >60 after compressions
7. **Step 25**: Improvement after epinephrine administration

### Cycling Logic:
- **Step 25 → Step 22**: If no improvement after epinephrine, return to compressions
- **Epinephrine Repeat**: Can be given every 3-5 minutes as needed
- **Continuous Assessment**: Each step includes decision points for improvement

## Navigation Functions in App.tsx:

- `handleNextStep()`: Linear progression through protocol
- `handleJumpToStep21()`: Skip to stabilization when baby improves
- `handleReturnToCompressions()`: Return to compressions for repeat cycle
- `handleCompleteProtocol()`: Return to home after stabilization

## Medical Accuracy Features:

### Automatic Timers:
- **Golden Minute**: Overall protocol timing
- **30-second PPV**: Ventilation assessment window
- **60-second Compressions**: Compression duration before reassessment
- **2-minute Epinephrine**: Post-medication monitoring period

### Voice Instructions:
- Hands-free operation for sterile environment
- Clear medical terminology
- Automatic progression cues
- Decision point prompts

### Documentation Integration:
- Timestamp logging for all interventions
- Dosage calculations for medications
- Heart rate and breathing assessments
- Complete audit trail for medical records

## Protocol Compliance:
- Follows NRP (Neonatal Resuscitation Program) guidelines
- Evidence-based decision algorithms
- Proper medication dosing (0.01-0.03 mg/kg epinephrine)
- Standard compression ratios (3:1)
- Appropriate oxygen management
- Temperature regulation emphasis

This implementation provides a complete, medically accurate neonatal resuscitation training application with proper decision branching and protocol flow as requested.
