"""Builds the SendGrid dynamic templates (Handlebars HTML) and their local previews.

    python emails/build.py

Writes:
  emails/sendgrid/<template>.html             paste into the SendGrid template version (Code editor)
  emails/sendgrid/<template>.test-data.json   paste into "Test Data" in the SendGrid editor (one file per variant)
  emails/preview/<template>[--variant].html   the template rendered with its test data, for emails/index.html
  emails/preview/previews.json                the subject lines and the list of previews, for emails/index.html
The previews use a small Handlebars subset ({{x}}, {{{x}}}, #if/else, #unless, #each), the same syntax SendGrid supports.
"""
import html, json, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
OUT, PRE = os.path.join(HERE, 'sendgrid'), os.path.join(HERE, 'preview')
LOGO = 'https://ayamuhammed11.github.io/kashier-sales-applications-prototype/img/kashier-logo-email.png'
PORTAL = 'https://ayamuhammed11.github.io/kashier-sales-applications-prototype'

# ---------- Design tokens (kashier-styleguide), as literal values: email clients ignore CSS variables ----------
FD = "'Outfit',Arial,Helvetica,sans-serif"       # display: headings
FB = "'Noto Sans',Arial,Helvetica,sans-serif"    # body
C = dict(fg='#202020', muted='#637373', cadet='#556767', border='#E6E8E8', subtle='#F5F6F6', bg='#F5F6F6',
         primary='#001F5F', link='#2955B1', white='#FFFFFF')
TONES = {  # status chip tones, as in the portal (.sc.*)
    'warn': ('#FFF7E8', '#B77801', '#FFE6B6'), 'bad': ('#FFEAED', '#A50017', '#FFD0D6'), 'ok': ('#F3FFF4', '#388E3B', '#D1FFD3'),
    'info': ('#F1F6FF', '#2955B1', '#DCE7FF'), 'neu': ('#F5F6F6', '#556767', '#E6E8E8')}


def chip(tone, text):
    bg, fg, bd = TONES[tone]
    return (f'<span style="display:inline-block;padding:2px 6px;border:1px solid {bd};border-radius:2px;background:{bg};color:{fg};'
            f'font-family:{FB};font-size:12px;line-height:18px;letter-spacing:.02em;text-transform:uppercase;white-space:nowrap;">{text}</span>')


def p(text, mb=16, size=14, color=None):
    return f'<p style="margin:0 0 {mb}px;font-family:{FB};font-size:{size}px;line-height:22px;color:{color or C["fg"]};">{text}</p>'


def h1(text):
    return f'<h1 style="margin:16px 0 12px;font-family:{FD};font-size:24px;line-height:32px;font-weight:700;color:{C["fg"]};">{text}</h1>'


def h2(text):
    return f'<h2 style="margin:0 0 8px;font-family:{FD};font-size:16px;line-height:24px;font-weight:700;color:{C["fg"]};">{text}</h2>'


def link(href, text):
    return f'<a href="{href}" style="color:{C["link"]};text-decoration:underline;">{text}</a>'


def section(inner, mt=28):
    return f'<div style="margin-top:{mt}px;">{inner}</div>'


def details(rows):
    """Label / value list. rows: (label, value) or a raw handlebars string to drop in as-is."""
    out = []
    for r in rows:
        if isinstance(r, str):
            out.append(r); continue
        out.append(drow(*r))
    return f'<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse;">{"".join(out)}</table>'


def drow(label, value):
    td = f'padding:10px 0;border-top:1px solid {C["subtle"]};vertical-align:top;font-family:{FB};'
    return (f'<tr><td class="lbl" width="160" style="{td}width:160px;padding-right:16px;font-size:13px;line-height:20px;color:{C["cadet"]};">{label}</td>'
            f'<td style="{td}font-size:14px;line-height:20px;color:{C["fg"]};">{value}</td></tr>')


def reason(label, text, meta):
    return (f'<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-collapse:separate;">'
            f'<tr><td style="padding:12px 16px;background:#FFEAED;border:1px solid #FFD0D6;border-radius:4px;font-family:{FB};">'
            f'<div style="font-size:13px;line-height:20px;font-weight:600;color:#A50017;">{label}</div>'
            f'<div style="margin-top:4px;font-size:14px;line-height:22px;color:{C["fg"]};">{text}</div>'
            f'<div style="margin-top:6px;font-size:12px;line-height:18px;color:{C["muted"]};">{meta}</div></td></tr></table>')


def button(href, text):
    return (f'<table role="presentation" cellspacing="0" cellpadding="0" border="0"><tr><td bgcolor="{C["primary"]}" style="border-radius:4px;">'
            f'<a href="{href}" style="display:inline-block;padding:11px 20px;border-radius:4px;font-family:{FB};font-size:14px;line-height:18px;'
            f'font-weight:600;color:{C["white"]};text-decoration:none;">{text}</a></td></tr></table>')


def shell(title, preheader, body, why):
    return f'''<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>{title}</title>
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@700&amp;family=Noto+Sans:wght@400;600&amp;display=swap" rel="stylesheet">
<style>
  body {{ margin: 0; padding: 0; -webkit-text-size-adjust: 100%; }}
  a {{ color: {C["link"]}; }}
  @media (max-width: 620px) {{
    .wrap {{ width: 100% !important; }}
    .px {{ padding-left: 20px !important; padding-right: 20px !important; }}
    .lbl {{ width: 120px !important; }}
    .outer {{ padding: 16px 8px !important; }}
  }}
</style>
</head>
<body style="margin:0;padding:0;background:{C["bg"]};">
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;">{preheader}&#8199;&#65279;&#847;&#8199;&#65279;&#847;&#8199;&#65279;&#847;</div>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="{C["bg"]}" style="background:{C["bg"]};">
<tr><td class="outer" align="center" style="padding:32px 16px;">
  <table role="presentation" class="wrap" width="600" cellspacing="0" cellpadding="0" border="0" style="width:600px;max-width:600px;background:{C["white"]};border:1px solid {C["border"]};border-radius:4px;border-collapse:separate;">
    <tr><td class="px" style="padding:20px 32px;border-bottom:1px solid {C["subtle"]};">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"><tr>
        <td style="vertical-align:middle;"><img src="{{{{logo_url}}}}" width="120" height="29" alt="Kashier" style="display:block;border:0;width:120px;height:29px;"></td>
        <td align="right" style="vertical-align:middle;font-family:{FB};font-size:12px;line-height:18px;color:{C["muted"]};">Agent Portal</td>
      </tr></table>
    </td></tr>
    <tr><td class="px" style="padding:28px 32px 32px;">
{body}
    </td></tr>
    <tr><td class="px" style="padding:16px 32px;background:{C["subtle"]};border-top:1px solid {C["border"]};border-radius:0 0 4px 4px;font-family:{FB};font-size:12px;line-height:18px;color:{C["muted"]};">{why}</td></tr>
  </table>
  <table role="presentation" class="wrap" width="600" cellspacing="0" cellpadding="0" border="0" style="width:600px;max-width:600px;">
    <tr><td class="px" style="padding:16px 32px 0;font-family:{FB};font-size:12px;line-height:18px;color:{C["muted"]};text-align:center;">Kashier · Agent Portal. This is an automatic email; replies are not read.</td></tr>
  </table>
</td></tr>
</table>
</body>
</html>
'''


# ---------- 1. Sales: a rate was rejected (service case in Waiting Rate Approval, or a Rate Approval Request) ----------
def rate_rows():
    td = f'padding:12px 0;border-top:1px solid {C["border"]};vertical-align:top;font-family:{FB};'
    decision = ('{{#if rejected}}' + chip('bad', 'Rejected') + '{{else}}{{#if approved}}' + chip('ok', 'Approved') +
                '{{else}}' + chip('neu', 'Not decided') + '{{/if}}{{/if}}')
    row = (f'<tr><td style="{td}padding-right:12px;">'
           f'<div style="font-size:14px;line-height:20px;color:{C["fg"]};{{{{#if rejected}}}}font-weight:600;{{{{/if}}}}">{{{{label}}}}</div>'
           f'{{{{#if institution}}}}<div style="font-size:12px;line-height:18px;color:{C["muted"]};">{{{{institution}}}}</div>{{{{/if}}}}'
           f'<div style="margin-top:4px;font-size:13px;line-height:20px;color:{C["cadet"]};">'
           f'{{{{#if current}}}}Current {{{{current}}}} · {{{{/if}}}}Requested <b style="color:{C["fg"]};">{{{{requested}}}}</b> · Published {{{{published}}}}</div>'
           f'{{{{#if comment}}}}<div style="margin-top:4px;font-size:13px;line-height:20px;color:#A50017;">{{{{decided_by}}}}: {{{{comment}}}}</div>{{{{/if}}}}'
           f'</td><td align="right" style="{td}white-space:nowrap;">{decision}</td></tr>')
    return (f'<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse;border-bottom:1px solid {C["border"]};">'
            f'{{{{#each rates}}}}{row}{{{{/each}}}}</table>')


rate_body = '\n'.join([
    '{{#if is_rate_change}}' + chip('bad', 'Rejected') + '{{else}}' + chip('warn', 'Pending Sales Action') + '{{/if}}',
    h1('{{#if is_rate_change}}Your rate change was rejected{{else}}A rate on your case was rejected{{/if}}'),
    p('Hi {{recipient_first_name}},', 8),
    p('{{decided_by_name}} ({{decided_by_role}}) rejected {{rejected_summary}} you requested for <b>{{service_name}}</b> at <b>{{merchant_name}}</b>.'
      '{{#if is_rate_change}} The service keeps its current rates.{{else}} The case is back with you.{{/if}}', 20),
    reason('Decision comment', '{{decision_comment}}', '{{decided_by_name}} ({{decided_by_role}}) · {{decided_at}}'),
    section(h2('Rates') + rate_rows()),
    section(h2('Case') + details([
        ('Case ID', link('{{case_url}}', '{{case_id}}')),
        ('Case type', '{{#if is_rate_change}}Rate Approval Request{{else}}Service Activation Request{{/if}}'),
        ('Merchant', '{{merchant_name}}'),
        ('Application', link('{{application_url}}', '{{application_id}}')),
        ('Service', '{{service_name}}'),
        ('Status', '{{#if is_rate_change}}' + chip('bad', 'Rejected') + '{{else}}' + chip('warn', 'Pending Sales Action') + '{{/if}}')])),
    section(h2('What to do next') +
            '{{#if is_rate_change}}' + p('The service keeps its current rates. To ask again, open the application, choose <b>Edit service</b>, and send new rates with a justification.', 20) +
            '{{else}}' + p('Change the rejected rate in the service setup and resubmit the case. Rates that were approved stay approved. '
                           'If the new rate is still below the published rate, it goes back to the approvers; otherwise the case goes to Underwriting Review.', 20) + '{{/if}}' +
            button('{{case_url}}', 'Open the case')),
])

# ---------- 2. Sales: Underwriting returned a case (Reject in Underwriting Review, or Missing bank requirements at Sent to Bank) ----------
changes_tbl = ('{{#if changes}}' + section(h2('Your requested changes') + details([
    '{{#each changes}}' + drow('{{label}}', f'<span style="color:{C["muted"]};text-decoration:line-through;">{{{{from}}}}</span> &rarr; <b>{{{{to}}}}</b>') + '{{/each}}'])) + '{{/if}}')

returned_body = '\n'.join([
    chip('warn', 'Pending Sales Action'),
    h1('{{#if is_bank_return}}The bank needs more for your case{{else}}Underwriting returned your case{{/if}}'),
    p('Hi {{recipient_first_name}},', 8),
    p('{{#if is_bank_return}}The bank asked for more before it can approve <b>{{case_title}}</b> for <b>{{merchant_name}}</b>. '
      '{{returned_by_name}} from Underwriting sent the case back to you.'
      '{{else}}{{returned_by_name}} from Underwriting returned <b>{{case_title}}</b> for <b>{{merchant_name}}</b> to you.{{/if}}', 20),
    reason('{{#if is_bank_return}}Missing bank requirements{{else}}Reason{{/if}}', '{{reason}}', '{{returned_by_name}} (Underwriting) · {{returned_at}}'),
    section(h2('Case') + details([
        ('Case ID', link('{{case_url}}', '{{case_id}}')),
        ('Case type', '{{case_type}}'),
        ('Merchant', '{{merchant_name}}'),
        ('Application', link('{{application_url}}', '{{application_id}}')),
        ('Returned from', '{{returned_from}}'),
        ('Status', chip('warn', 'Pending Sales Action'))])),
    changes_tbl,
    section(h2('What to do next') +
            p('Fix what the {{#if is_bank_return}}bank asked for{{else}}reason asks for{{/if}}, then open the case and choose <b>Edit and resubmit</b>. '
              'The case goes back to Underwriting Review.{{#if can_cancel}} If the change is no longer needed, you can cancel it from the case.{{/if}}', 20) +
            button('{{case_url}}', 'Open the case')),
])

# ---------- 3. Operations: a case reached Pending Onboarding Configurations ----------
ops_rates = ('{{#each rates}}' + drow('{{label}}{{#if institution}}<div style="font-size:12px;line-height:18px;color:' + C['muted'] + ';">{{institution}}</div>{{/if}}',
                                     '<b>{{value}}</b>') + '{{/each}}')
ops_body = '\n'.join([
    chip('info', 'Pending Onboarding Configurations'),
    h1('New service to configure'),
    p('Hi {{recipient_first_name}},', 8),
    p('<b>{{service_name}}</b> for <b>{{merchant_name}}</b> is approved by Underwriting{{#if bank_name}} and by {{bank_name}}{{/if}}. '
      'Set it up so the merchant can start using it.', 20),
    section(h2('Merchant') + details([
        ('Merchant', '{{merchant_name}}'),
        ('Legal name', '{{legal_name}}'),
        ('Application', link('{{application_url}}', '{{application_id}}')),
        ('Salesperson', '{{salesperson_name}}'),
        '{{#if payout_method}}' + drow('Primary payout method', '{{payout_method}}') + '{{/if}}']), 0),
    section(h2('Service setup') + details([
        ('Case ID', link('{{case_url}}', '{{case_id}}')),
        ('Service', '{{service_name}}'),
        ('Model', '{{model}}'),
        '{{#if bank_name}}' + drow('Financial institution', '{{bank_name}}') + '{{/if}}',
        '{{#if installment_plans}}{{#each installment_plans}}' + drow('Installment plans', '{{institution}}: {{plans}}') + '{{/each}}{{/if}}',
        '{{#if currencies}}' + drow('Accepted currencies', '{{currencies}}') + '{{/if}}',
        '{{#if operations}}' + drow('Advanced operations', '{{operations}}') + '{{/if}}',
        '{{#if notes}}' + drow('Notes', '{{notes}}') + '{{/if}}'])),
    section(h2('Rates') + details([ops_rates]) +
            '{{#if bank_rates_by}}' + p('Rates entered from the bank&rsquo;s email by {{bank_rates_by}} on {{bank_rates_at}}.', 0, 13, C['muted']).replace('margin:0 0 0px', 'margin:8px 0 0') + '{{/if}}'),
    section(h2('Approvals') + details([
        ('Underwriting', '{{uw_approved_by}} · {{uw_approved_at}}'),
        '{{#if bank_approved_at}}' + drow('Bank', '{{bank_name}} · {{bank_approved_at}}') + '{{/if}}',
        '{{#if bank_approval_ref}}' + drow('Bank approval reference', '{{bank_approval_ref}}') + '{{/if}}',
        '{{#if bank_mid}}' + drow('Bank MID', '{{bank_mid}}') + '{{/if}}',
        '{{#if bank_tid}}' + drow('TID', '{{bank_tid}}') + '{{/if}}'])),
    section(h2('What to do next') +
            p('Set up the merchant with the bank MID and TID, enter the approved rates and run a test transaction. Then open the case, choose <b>Configurations done</b> and tick the checklist. The service then shows as Active on the application.', 20) +
            button('{{case_url}}', 'Open the case')),
])

TEMPLATES = [
    dict(key='sales-rate-rejected', name='Sales: rate rejected',
         to='The salesperson who requested the rates', when='The Sales Manager or Head of Sales rejects a rate: on a new service case in Waiting Rate Approval (the case goes to Pending Sales Action), or on a Rate Approval Request (the request is Rejected).',
         subject='{{#if is_rate_change}}Rate change rejected{{else}}Rate rejected{{/if}} · {{case_id}} · {{merchant_name}}',
         preheader='{{decided_by_name}} rejected {{rejected_summary}} for {{service_name}} at {{merchant_name}}.',
         body=rate_body, why='You get this email because you requested these rates.'),
    dict(key='sales-case-returned', name='Sales: case returned by Underwriting',
         to='The salesperson who submitted the case', when='Underwriting rejects a case in Underwriting Review, or marks Missing bank requirements on a case in Sent to Bank. Either way the case goes to Pending Sales Action. Any case type.',
         subject='{{#if is_bank_return}}Bank needs more{{else}}Case returned{{/if}} · {{case_id}} · {{merchant_name}}',
         preheader='{{case_title}} for {{merchant_name}} is back with you: {{reason}}',
         body=returned_body, why='You get this email because you submitted this case.'),
    dict(key='ops-pending-configuration', name='Operations: service to configure',
         to='The Operations team (group address)', when='A service case moves to Pending Onboarding Configurations: Approved by bank or Save bank rates (PSP rate request) at Sent to Bank, or UW Approved for BNPL services that skip the bank.',
         subject='To configure · {{service_name}} · {{merchant_name}} · {{case_id}}',
         preheader='{{service_name}} for {{merchant_name}} is approved and ready to configure.',
         body=ops_body, why='You get this email because you are in the Operations team.'),
]

common = lambda case: dict(logo_url=LOGO, case_url=f'{PORTAL}/cases.html?case={case}', application_url=f'{PORTAL}/sales-applications/application.html?app=APP-24081411')
DATA = {
    'sales-rate-rejected': [
        ('', 'New service case', dict(common('CASE-211'), recipient_first_name='Nour', is_rate_change=False, case_id='CASE-211', application_id='APP-24081411',
             merchant_name='Luxor Heritage Tours', service_name='Card (Online)', decided_by_name='Karim Zaki', decided_by_role='Head of Sales',
             decided_at='21 Oct 2026, 11:40', rejected_summary='1 of the 3 rates', decision_comment='0.9% is too far below the floor for a new travel merchant. 1.25% is the lowest we can do.',
             rates=[dict(label='Local rates', institution='Bank Misr', requested='0.90% + 2.00 EGP', published='1.72% + 1.96 EGP', rejected=True, approved=False, decided_by='Karim Zaki', comment='0.9% is too far below the floor.'),
                    dict(label='International rate (EGP)', institution='Bank Misr', requested='2.20% + 2.90 EGP', published='2.45% + 2.94 EGP', rejected=False, approved=True),
                    dict(label='International rate (USD)', institution='Bank Misr', requested='2.30% + 2.90 EGP', published='2.45% + 2.94 EGP', rejected=False, approved=True)])),
        ('rate-change', 'Rate Approval Request', dict(common('CASE-313'), recipient_first_name='Nour', is_rate_change=True, case_id='CASE-313', application_id='APP-24081411',
             merchant_name='Luxor Heritage Tours', service_name='Basata (Online)', decided_by_name='Nadia Salah', decided_by_role='Sales Manager',
             decided_at='21 Oct 2026, 09:15', rejected_summary='the rate change', decision_comment='Volume does not support a lower selling rate yet. Ask again after Q1.',
             rates=[dict(label='Selling rate', institution='', current='2.50% + 1.50 EGP', requested='2.30% + 1.50 EGP', published='2.50% + 1.50 EGP', rejected=True, approved=False, decided_by='Nadia Salah', comment='Ask again after Q1.')])),
    ],
    'sales-case-returned': [
        ('', 'Underwriting Review', dict(common('CASE-183'), recipient_first_name='Nour', is_bank_return=False, case_id='CASE-183', case_title='Merchant information update',
             case_type='Change KYB/KYC', application_id='APP-24081411', merchant_name='Luxor Heritage Tours', returned_from='Underwriting Review',
             returned_by_name='Rana Adel', returned_at='20 Oct 2026, 16:05', can_cancel=True,
             reason='The new commercial register number does not match the uploaded commercial register. Please check the number with the merchant.',
             changes=[dict(label='Commercial register no.', **{'from': '118204', 'to': '118240'}), dict(label='Business address', **{'from': '12 Corniche El Nil, Luxor', 'to': '14 Corniche El Nil, Luxor'})])),
        ('bank', 'Missing bank requirements', dict(common('CASE-211'), recipient_first_name='Nour', is_bank_return=True, case_id='CASE-211', case_title='Card (Online)',
             case_type='Service Activation Request', application_id='APP-24081411', merchant_name='Luxor Heritage Tours', returned_from='Sent to Bank',
             returned_by_name='Rana Adel', returned_at='20 Oct 2026, 13:30', can_cancel=False,
             reason='Bank Misr needs the signed acquiring agreement on the bank letterhead, stamped by the merchant.', changes=[])),
    ],
    'ops-pending-configuration': [
        ('', 'Card via a bank', dict(common('CASE-211'), recipient_first_name='team', case_id='CASE-211', application_id='APP-24081411', merchant_name='Luxor Heritage Tours',
             legal_name='Luxor Heritage Tours for Tourism S.A.E.', salesperson_name='Nour Hamdy', payout_method='Bank account · Bank Misr · **** 4821',
             service_name='Card (Online)', model='PF - Online', bank_name='Bank Misr', currencies='EGP', operations='Recurring, Auth & Cap', notes='Merchant wants recurring payments for tour deposits.',
             installment_plans=[], rates=[dict(label='Local rates', institution='', value='1.72% + 1.96 EGP'), dict(label='International rate (EGP)', institution='', value='2.45% + 2.94 EGP')],
             bank_rates_by='', bank_rates_at='', uw_approved_by='Rana Adel', uw_approved_at='14 Oct 2026', bank_approved_at='20 Oct 2026',
             bank_approval_ref='BM-APR-2026-30411', bank_mid='402118765', bank_tid='77812290')),
    ],
}

# ---------- A small Handlebars renderer for the previews ----------
TOK = re.compile(r'(\{\{\{.*?\}\}\}|\{\{.*?\}\})', re.S)


def parse(src):
    root = {'kids': []}; stack = [root]; cur = root['kids']
    for part in TOK.split(src):
        if not part: continue
        if part.startswith('{{{'):
            cur.append(('var', part[3:-3].strip(), True)); continue
        if not part.startswith('{{'):
            cur.append(('txt', part)); continue
        t = part[2:-2].strip()
        if t.startswith('#'):
            kind, _, arg = t[1:].partition(' ')
            node = {'kind': kind, 'arg': arg.strip(), 'kids': [], 'else': []}; cur.append(('blk', node)); stack.append(node); cur = node['kids']
        elif t == 'else':
            cur = stack[-1]['else']
        elif t.startswith('/'):
            stack.pop(); cur = stack[-1]['kids']
        else:
            cur.append(('var', t, False))
    assert len(stack) == 1, 'unclosed block'
    return root['kids']


def look(name, ctx):
    if name == 'this': return ctx[-1]
    for c in reversed(ctx):
        if isinstance(c, dict) and name in c: return c[name]
    return ''


def render(nodes, ctx):
    out = []
    for n in nodes:
        if n[0] == 'txt': out.append(n[1])
        elif n[0] == 'var':
            v = look(n[1], ctx); v = '' if v is None else str(v)
            out.append(v if n[2] else html.escape(v, quote=False))
        else:
            b = n[1]; v = look(b['arg'], ctx)
            if b['kind'] == 'each':
                out.append(''.join(render(b['kids'], ctx + [x]) for x in v) if v else render(b['else'], ctx))
            elif b['kind'] in ('if', 'unless'):
                ok = bool(v) != (b['kind'] == 'unless')
                out.append(render(b['kids'] if ok else b['else'], ctx))
    return ''.join(out)


os.makedirs(OUT, exist_ok=True); os.makedirs(PRE, exist_ok=True)
index = []
for t in TEMPLATES:
    src = shell(t['subject'], t['preheader'], t['body'], t['why'])
    parse(src)  # fails on an unclosed block
    open(os.path.join(OUT, t['key'] + '.html'), 'w', encoding='utf-8', newline='\n').write(src)
    for vkey, vname, data in DATA[t['key']]:
        suffix = '--' + vkey if vkey else ''
        open(os.path.join(OUT, f"{t['key']}{suffix}.test-data.json"), 'w', encoding='utf-8', newline='\n').write(json.dumps(data, indent=2, ensure_ascii=False) + '\n')
        local = dict(data, logo_url='../../img/kashier-logo-email.png')
        open(os.path.join(PRE, f"{t['key']}{suffix}.html"), 'w', encoding='utf-8', newline='\n').write(render(parse(src), [local]))
        index.append(dict(key=t['key'], variant=vname, file=f"{t['key']}{suffix}.html", data=f"{t['key']}{suffix}.test-data.json", name=t['name'],
                          to=t['to'], when=t['when'], subject=render(parse(t['subject']), [data]), subject_tpl=t['subject']))
json.dump(index, open(os.path.join(PRE, 'previews.json'), 'w', encoding='utf-8'), indent=2, ensure_ascii=False)
print('\n'.join(f"{i['file']}: {i['subject']}" for i in index))
