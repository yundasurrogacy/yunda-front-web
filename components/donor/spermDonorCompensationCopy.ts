interface PaymentDetail {
  title: string
  body: string
}

interface CompensationCopy {
  title: string
  lead: string
  answerTitle: string
  answerBody: string
  paymentTitle: string
  paymentDetails: PaymentDetail[]
  factorsTitle: string
  factors: PaymentDetail[]
  comparisonTitle: string
  comparisonToggle: string
  comparisonIntro: string
  rows: { title: string, prompt: string }[]
  terms: PaymentDetail[]
  faqTitle: string
  faqs: { q: string, a: string }[]
}

export const spermDonorCompensationCopy: Record<'en' | 'zh', CompensationCopy> = {
  en: {
    title: 'How to Compare Sperm Donor Compensation',
    lead: 'Know what a quoted amount covers and what participation could cost you in time and expenses. Use this guide to compare two programs before you apply.',
    answerTitle: 'Do sperm donors get paid?',
    answerBody: 'Some programs offer compensation for eligible participation, reimbursement for approved expenses, or both. Ask for the current written terms for screening and for later visits.',
    paymentTitle: 'How would I receive compensation?',
    paymentDetails: [
      {
        title: 'When would I be paid?',
        body: 'Ask what starts the payment window and when each portion is due if payment is split.',
      },
      {
        title: 'How would I receive it?',
        body: 'Ask which payment methods are available, what setup they require, and how you’ll know a payment was sent.',
      },
      {
        title: 'What has to happen first?',
        body: 'Check whether payment depends on attending a visit, providing an accepted sample, or completing a later step. Ask who confirms you’ve met the condition.',
      },
    ],
    factorsTitle: 'Four factors to compare',
    factors: [
      {
        title: 'What the amount covers',
        body: 'Check whether the quoted amount is for one visit, an accepted sample, or a set of visits. Ask what it takes to reach any advertised maximum.',
      },
      {
        title: 'Time and travel',
        body: 'Look at how often you’d need to go, where the visits take place, and how much time to set aside for each trip.',
      },
      {
        title: 'Out-of-pocket expenses',
        body: 'Find out which expenses, such as parking or transport, you’d pay up front and whether you could claim them back.',
      },
      {
        title: 'Changes to participation',
        body: 'Check how canceling a visit, taking a break, or leaving the program affects compensation and any outstanding expenses.',
      },
    ],
    comparisonTitle: 'Compare two programs side by side',
    comparisonToggle: 'Enter program terms',
    comparisonIntro: 'Use each program’s current agreement, payment schedule, and expense policy to fill in the columns below. Note the relevant clause or page number. Mark any missing answer to confirm with the program.',
    rows: [
      {
        title: 'Payment timing and method',
        prompt: 'Record each due date or payment window, the method you’d use, and any setup steps.',
      },
      {
        title: 'Conditions for payment',
        prompt: 'List the requirement and who verifies it for each payment. Record screening and later visits separately if their terms differ.',
      },
      {
        title: 'Amount and what it covers',
        prompt: 'Pair each amount with the visit, sample, or group of visits it covers. Record any cap or bonus separately with its conditions.',
      },
      {
        title: 'Visits and follow-up',
        prompt: 'Record the location, frequency, time per visit including travel, and any follow-up appointments.',
      },
      {
        title: 'Expenses and reimbursement',
        prompt: 'List what you’d pay up front, what you can claim, and any limits, approval steps, receipts, or deadlines.',
      },
      {
        title: 'Cancellation, pauses, or withdrawal',
        prompt: 'For each situation, note whom to contact and what happens to eligible compensation, conditional payments, and pending expense claims.',
      },
    ],
    terms: [
      {
        title: 'Start both timelines at the same point',
        body: 'Pick a period that starts when you would first contact either program and ends on the same date for both. Pencil in each activity on the date you could actually do it. If a program gives a range for an appointment or decision, use the later end in one version of your plan. This lets you see how far you could realistically get within the time you have set aside.',
      },
      {
        title: 'Keep a running balance',
        body: 'For each week, note the money you expect to spend and the money you expect to receive during that week. Carry the balance forward so you can see the most you might have to cover from your own budget at once. Keep a separate note of amounts that may arrive after the end of your comparison period. A weekly view makes it easier to decide whether you can manage the weeks when you have several trips close together.',
      },
      {
        title: 'Compare the full time away from home or work',
        body: 'Suppose Program A has an opening before work and Program B has a closer site with openings during your shift. Put both trips into an ordinary week. Count the time from when you leave for the visit to when you can return to your plans, including the trip and any time the program asks you to set aside at the site. Then check what making room for the visit would change. An appointment during your shift could mean asking for time off. An early appointment could mean rearranging a morning routine. Use the schedule you can actually keep when estimating your participation.',
      },
      {
        title: 'Try one interruption that could happen to you',
        body: 'If your work shifts sometimes change, pick a week when you could lose your usual appointment slot. Move that appointment to the next opening the program has described and carry the change through the rest of your calendar. If the shift creates a gap in the written schedule, show that exact sequence to the coordinator. Ask for a written explanation you can attach to the relevant clause.',
      },
      {
        title: 'Read the documents as a set',
        body: 'Check the effective date and site on the agreement and on each attachment. When the agreement refers to a separate schedule, get a copy of the version it names. Save the email or message that came with the documents and keep the applicable versions together. If you receive an update, write down when it arrived and ask which activities it applies to so you can update the right part of your plan.',
      },
      {
        title: 'Decide what would make the schedule workable',
        body: 'Before choosing, write a sentence about what you can realistically commit to. You might need appointments outside your work hours, a manageable trip on public transit, or enough notice to arrange care. Read each plan against that sentence. Circle any unresolved detail that would change your decision and ask about it first. You can return to the smaller questions once you know the arrangement fits your daily life.',
      },
    ],
    faqTitle: 'Common questions about compensation terms',
    faqs: [
      {
        q: 'What payment records should I keep for tax time?',
        a: 'Ask whether the program provides payment statements or year-end documents and where to find them. Save those records alongside your agreement and receipts. Keep compensation and expense reimbursements on separate lines in your notes so you can match each amount to the program’s statement. If the statement is unclear or incomplete, ask the payment contact for an itemized record. A qualified tax professional can explain how the amounts apply to your own filing situation.',
      },
      {
        q: 'What if the program quotes only a monthly maximum?',
        a: 'Ask for the amount attached to each eligible activity and what would have to happen in a month to reach that figure. Then work from the visits you can actually attend. If some of the payment depends on a later review, record the date you expect to meet the condition and the date the payment could arrive separately.',
      },
      {
        q: 'Can I use online reviews to compare the programs?',
        a: 'Reviews can suggest questions to ask, especially when several people describe the same experience. If someone mentions difficulty reaching a coordinator, ask each program how it handles donor questions and when staff usually respond. Check the date and location of the review so you can put the comment in context.',
      },
      {
        q: 'What if a staff member explains a term differently from the agreement?',
        a: 'Quote the clause and summarize what you heard, including the date of the conversation. Ask the program to explain how the two statements fit together for your situation. If the explanation changes how you would proceed, request the applicable wording or an updated document and save the response with your copy.',
      },
      {
        q: 'What if I find the written terms hard to read?',
        a: 'Ask whether the program offers a plain-language copy, a version in your preferred language, or time to walk through the agreement with a staff member. Mark the passages you want to discuss so you can ask about them one at a time. If you receive a summary, ask the program to point you to the corresponding passages in the agreement.',
      },
      {
        q: 'What should I keep after each appointment?',
        a: 'A short note with the site, date, appointment reference, and any message about next steps is enough to help you find the visit later. Save confirmations and keep expense receipts in the same place. For each payment received, record the date and the activity the program says it covers. That makes it easier to follow up on a specific item.',
      },
      {
        q: 'What should I send if a payment looks different from my records?',
        a: 'Use the program’s payment contact. Give the relevant dates, visit or claim reference, and the amount shown in your records. Ask for an itemized explanation and a date for the next update. Keep the reply with your original note so anyone helping you can pick up the same question without starting the explanation over.',
      },
      {
        q: 'What if I need to discuss a private issue that affects my availability?',
        a: 'Ask which contact handles scheduling and which channel the program uses for private information. You can start a scheduling message with the date affected and the change you need. If someone requests further details, ask whom to contact directly. Keep your comparison notes focused on the schedule and the terms you are deciding about.',
      },
    ],
  },
  zh: {
    title: '如何比较捐精补偿和支付条款',
    lead: '先弄清一笔补偿对应哪些事项，也算算自己要花多少时间、垫付多少费用。申请前，可以用这份指南对照两个项目的条款。',
    answerTitle: '捐精会有补偿吗？',
    answerBody: '部分项目会为符合条件的参与提供补偿，或报销经批准的费用，也可能两项都有。请向项目方索取筛查和后续到访分别适用的现行书面条款。',
    paymentTitle: '捐精补偿怎么领？',
    paymentDetails: [
      {
        title: '什么时候支付？',
        body: '问清付款时限从哪一步开始计算。如果分批支付，确认每笔款项最迟什么时候支付。',
      },
      {
        title: '通过什么方式领取？',
        body: '问清可选的收款方式、需要提前办理的手续，以及怎样得知款项已发出。',
      },
      {
        title: '满足什么条件才支付？',
        body: '确认是完成到访、样本通过审核，还是完成后续步骤后才符合支付条件，再问清由谁确认。',
      },
    ],
    factorsTitle: '比较项目时看这四点',
    factors: [
      {
        title: '补偿金额对应什么',
        body: '看清金额是按一次到访、一份通过审核的样本，还是多次到访计算。如果写的是最高金额，问清达到上限需要满足哪些条件。',
      },
      {
        title: '需要多少时间和路程',
        body: '看看多久要去一次、到访地点在哪里，以及每次连同往返需要预留多少时间。',
      },
      {
        title: '哪些费用需要自己先付',
        body: '问清停车费、交通费等哪些支出需要先垫付，哪些可以向项目方申请报销。',
      },
      {
        title: '安排改变后怎么处理',
        body: '确认取消预约、暂停或退出项目时，补偿和还没报销的费用会怎么处理。',
      },
    ],
    comparisonTitle: '并排比较两个项目的条款',
    comparisonToggle: '填写项目条款',
    comparisonIntro: '根据各项目的现行协议、支付说明和报销政策，在下面两列填写。顺手记下对应的条款或页码，找不到答案的地方标为「待确认」。',
    rows: [
      {
        title: '支付时间与方式',
        prompt: '记下每笔款项的支付日期或时限、你会使用的收款方式，以及需要提前办的手续。',
      },
      {
        title: '支付条件',
        prompt: '逐笔记下支付条件和确认人。如果筛查与后续到访适用的条款不同，分开记录。',
      },
      {
        title: '补偿金额与计算方式',
        prompt: '把金额与对应的到访、样本或到访次数写在一起。若有金额上限或额外补偿，单独记下条件。',
      },
      {
        title: '到访与后续安排',
        prompt: '记下到访地点、频率、每次加上往返所需的时间，以及是否有后续到访。',
      },
      {
        title: '费用与报销',
        prompt: '列出要垫付的费用、可报销的项目，以及适用的上限、审批手续、凭证和申请期限。',
      },
      {
        title: '取消、暂停或退出',
        prompt: '分别记下该联系谁，以及已符合条件的补偿、仍待满足条件的款项和待处理的报销会如何处理。',
      },
    ],
    terms: [
      {
        title: '用同一个起点安排两份日历',
        body: '从你打算联系项目方的那周起算，两份日历用同一个结束日期。把每件事排在你实际有空的日期。如果预约或审核只给了一个时间范围，可以先按较晚的日期排一版。这样能看清在你预留的时间里，两边分别能走到哪一步。',
      },
      {
        title: '逐周算一下自己要垫多少钱',
        body: '写下每周预计支出和当周预计到账的款项，把余额带到下一周。这样能估算整个期间最多需要先从自己的预算里拿出多少钱。比较期结束后才可能到账的款项另记一栏。如果几次往返集中在同一周，也可以一眼看出那周的支出是否安排得过来。',
      },
      {
        title: '把往返和候诊都算进时间',
        body: '假设项目 A 能约在上班前。项目 B 的地点更近，可约时段在上班期间。把两次到访分别放进平常的一周，从出门到能回去继续原来的安排，算上来回路程和项目方请你在现场预留的时间。再看看需要调整哪些事。上班期间去一趟可能得请假，早上去也可能要重新安排出门前的事。估算自己能参加到什么程度时，用实际能坚持的日程来算。',
      },
      {
        title: '试排一次你可能遇到的改期',
        body: '如果你偶尔会换班，可以挑一周，假设原来的到访时段用不了。按项目方告知的下一个可约时段重新排，再看看后面的安排会怎么变。如果书面说明没有提到这种情况，把前后日期发给协调人员，请对方书面说明，并把回复保存在对应条款旁边。',
      },
      {
        title: '把协议和附件按版本一起保存',
        body: '核对协议及附件上的生效日期和适用地点。如果协议提到另有一份支付明细，向项目方索取协议所指的版本。把发送文件的邮件或消息与对应版本放在一起。收到更新时，记下收到的日期，问清新版从哪些事项开始适用，再调整日历里对应的部分。',
      },
      {
        title: '写下自己能承担的安排',
        body: '选之前，先用一句话写清你能做到什么。比如只能在下班后到访、需要坐公共交通方便抵达，或者得提前留出照顾家人的时间。按这些条件看两份日历，圈出任何可能改变你决定的待确认事项，先问清这些。日常安排可行后，再处理影响较小的问题。',
      },
    ],
    faqTitle: '捐精补偿条款常见问题',
    faqs: [
      {
        q: '为了报税，应保留哪些付款记录？',
        a: '可以问项目方是否会提供付款明细或年终文件，以及去哪里查阅。把这些文件与协议、收据一起保存。在自己的记录里分开记下补偿和费用报销，方便逐笔核对。如果明细不完整，可以请付款联系人补充。涉及自己的申报方式，请向有资质的税务专业人士确认。',
      },
      {
        q: '如果项目只给出每月最高补偿，怎么比较？',
        a: '先问每项符合条件的活动对应多少补偿，以及达到月度上限要完成哪些步骤。再用自己实际能安排的到访来估算。如果部分款项需要等后续审核，把预计满足条件的日期和可能到账的日期分开记录。',
      },
      {
        q: '网上的评价能用来比较项目吗？',
        a: '评价可以帮你想到该问哪些问题，尤其是几个人都提到同一件事时。比如有评价说协调人员不好联系，就可以问两家项目平时怎么处理捐精者的咨询、工作人员通常什么时候回复。也看看评价的日期和涉及的地点，了解它是在什么情况下写的。',
      },
      {
        q: '工作人员口头解释和协议写法不一致怎么办？',
        a: '把相关条款原文发过去，再简要写下当时听到的解释和沟通日期，请项目方说明两处表述在你的情况下如何适用。如果这会影响你下一步的安排，请对方发来适用的书面措辞或更新文件，并和现有条款一起保存。',
      },
      {
        q: '如果看不懂书面条款怎么办？',
        a: '可以问项目方有没有通俗版、你更熟悉的语言版本，或者能否约时间请工作人员带你过一遍协议。先把想讨论的段落标出来，沟通时逐条问。如果项目方发来一份摘要，也可以请他们指出每点在正式协议里对应哪一段。',
      },
      {
        q: '每次到访结束后应该留哪些记录？',
        a: '简单记下地点、日期、预约编号，以及关于下一步安排的消息，日后就容易查到是哪次到访。预约确认和费用凭证可以放在一起。每笔到账款项也记下日期，以及项目方说明它对应的事项，方便之后逐笔核对。',
      },
      {
        q: '到账金额和自己的记录对不上，要发什么给项目方？',
        a: '联系项目方负责支付的人，给出相关日期、到访或报销申请编号，以及你记录的金额。请对方发一份逐项说明，并告知下次什么时候能收到进展。把回复放在原记录旁边，后续换人处理时也可以接着核对。',
      },
      {
        q: '如果影响到访时间的原因比较私密，怎么沟通？',
        a: '先问谁负责改期，以及项目通过什么渠道接收私人信息。提出改期时，可以先说明受影响的日期和需要做的调整。如果对方还需要了解细节，再问应该直接联系哪位人员。比较两家项目的笔记里，记下日程和决定所需的条款就够了。',
      },
    ],
  },
}
