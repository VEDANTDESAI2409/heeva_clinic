# EmailJS Template Content — Copy-Paste Ready

> Problem: emails arrive but details don't show → the EmailJS template content doesn't reference the variables, or uses wrong names.
> Fix: paste the exact content below into your EmailJS templates (Body/HTML section). The variable names MUST match exactly (`{{patient_name}}` etc.).

---

## TEMPLATE 1 — Patient acknowledgement (`template_23cn1sv`)

**To Email field:** `{{to_email}}`
**Reply To field:** `{{reply_to}}`
**Subject:**
```
Appointment Request Received — {{booking_ref}}
```

**Content:**
```
Dear {{patient_name}},

Thank you for choosing HEEVA Clinic.

We have successfully received your appointment request.

Your appointment request details are:

Service: {{service}}
Preferred Date: {{date}}
Preferred Time: {{time}}
Booking Reference: {{booking_ref}}
Status: {{status}}

Please note that this is only an appointment request and not the final confirmed appointment.

Our clinic team will contact you shortly to confirm your appointment and final time slot.

Thank you,
HEEVA Clinic
Trust • Care • Evidence

Clinic Phone: {{clinic_phone}}
Clinic Email: {{clinic_email}}
```

---

## TEMPLATE 2 — Clinic notification (`template_9q3okq7`)

**To Email field:** `{{to_email}}`
**Reply To field:** `{{reply_to}}`
**Subject:**
```
🔔 New Appointment Request — {{patient_name}}
```

**Content:**
```
New Appointment Request Received

Patient Name: {{patient_name}}
Phone / WhatsApp: {{patient_phone}}
Email: {{patient_email}}
Age: {{patient_age}}
Gender: {{patient_gender}}

Service: {{service}}
Preferred Date: {{date}}
Preferred Time: {{time}}
Reason for Visit: {{reason}}

Booking Reference: {{booking_ref}}
Status: {{status}}

────────────────────
{{clinic_name}}
Clinic Phone: {{clinic_phone}}
Clinic Email: {{clinic_email}}
Reply to patient: {{reply_to}}
```

---

## Steps in EmailJS dashboard

1. dashboard.emailjs.com → Email Templates
2. Open `template_23cn1sv` (patient) → paste Subject + Content above → **Save**
3. Open `template_9q3okq7` (clinic) → paste Subject + Content above → **Save**
4. ⚠️ **Typing tips:**
   - Variable names bilkul same lakhso: `{{patient_name}}` (underscore, no spaces)
   - `{{patient_name }}` ya `{{patientName}}` → **na chalay** (literal dikhse)
   - Copy-paste karo, manually type na karo
5. Test: booking karo → dono emails details sāthe aavse

## Full variable list (code sends a badha)

`to_email` · `to_name` · `patient_name` · `patient_phone` · `patient_email` · `patient_age` · `patient_gender` · `service` · `date` · `time` · `reason` · `booking_ref` · `status` · `clinic_name` · `clinic_phone` · `clinic_email` · `reply_to`
