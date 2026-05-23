
import React, { useState } from 'react';
import { Sprout, Scale, Heart, Shield, Gavel, ArrowRight, RefreshCw, BookOpen, AlertTriangle } from 'lucide-react';

interface Option {
  id: string;
  text: string;
  type: 'legalistic' | 'permissive' | 'spirit-led';
  analysis: string;
  scripture: string;
}

interface Scenario {
  id: number;
  title: string;
  fruit: string;
  context: string;
  dilemma: string;
  options: Option[];
}

const SCENARIOS: Scenario[] = [
  {
    id: 1,
    title: "The Silent Borrower",
    fruit: "Goodness & Integrity",
    context: "Workplace Ethics",
    dilemma: "You witness a colleague, who you know is struggling financially due to her father's medication costs, take $50 from the petty cash box. Two days later, you see her sneak the money back in. No one else noticed. She is a hard worker and this is out of character.",
    options: [
      {
        id: 'A',
        text: "Report the incident to HR immediately. Theft is theft, regardless of the motive or return.",
        type: 'legalistic',
        analysis: "While factually correct, this approach lacks the 'Goodness' that seeks restoration over punishment. It adheres to the letter of the law but misses the spirit of mercy.",
        scripture: "Micah 6:8 - 'To act justly and to love mercy...'"
      },
      {
        id: 'B',
        text: "Say nothing. She returned the money, so no harm was done, and you don't want to cause trouble.",
        type: 'permissive',
        analysis: "This avoids conflict but fails in 'Integrity'. Ignoring the breach of trust enables potential future risks and misses a chance to minister to her real need.",
        scripture: "Proverbs 28:23 - 'He who rebukes a man will afterward find more favor than he who flatters with the tongue.'"
      },
      {
        id: 'C',
        text: "Privately confront her. Acknowledge the return, but insist she confess to the manager or accept your help in doing so, offering to advocate for her situation.",
        type: 'spirit-led',
        analysis: "This balances Justice (the rule was broken) with Mercy (advocacy). It creates accountability while offering a pathway to restoration.",
        scripture: "Galatians 6:1 - 'Brothers and sisters, if someone is caught in a sin, you who live by the Spirit should restore that person gently.'"
      }
    ]
  },
  {
    id: 2,
    title: "The Toxic Prayer Request",
    fruit: "Self-Control & Kindness",
    context: "Small Group Ministry",
    dilemma: "In your small group, a member shares a 'prayer request' about a church leader that contains sensitive, unverified, and damaging personal details. The group leans in, eager to hear more 'so they can pray better.'",
    options: [
      {
        id: 'A',
        text: "Let them finish, then quickly change the subject to something else to avoid awkwardness.",
        type: 'permissive',
        analysis: "Passive peace-keeping allows the damage of gossip to take root. Kindness sometimes requires the bravery to stop poison from spreading.",
        scripture: "Ephesians 4:29 - 'Do not let any unwholesome talk come out of your mouths...'"
      },
      {
        id: 'B',
        text: "Interrupt immediately. Gently state that this sounds like private information and suggest praying for the leader's general well-being without discussing details.",
        type: 'spirit-led',
        analysis: "This exercises Self-Control over curiosity and Kindness toward the absent leader. It protects the group's integrity.",
        scripture: "Proverbs 11:13 - 'A gossip betrays a confidence, but a trustworthy person keeps a secret.'"
      },
      {
        id: 'C',
        text: "Publicly rebuke the member for gossiping and question their spiritual maturity in front of everyone.",
        type: 'legalistic',
        analysis: "While the gossip is wrong, a harsh public rebuke lacks Gentleness. You may win the argument but lose the person.",
        scripture: "2 Timothy 2:24 - 'And the Lord’s servant must not be quarrelsome but must be kind to everyone...'"
      }
    ]
  },
  {
    id: 3,
    title: "The Unearned Credit",
    fruit: "Humility & Peace",
    context: "Professional Ambition",
    dilemma: "Your team launches a project that becomes a massive success. Your boss praises you publicly for a specific innovative idea that was actually suggested by a quiet intern who is not in the meeting. Correcting the boss might embarrass him and hurt your promotion chances.",
    options: [
      {
        id: 'A',
        text: "Accept the praise now, but thank the intern privately later and buy them a gift.",
        type: 'permissive',
        analysis: "This comforts your conscience but denies the intern the public recognition they deserve. It prioritizes your peace over truth.",
        scripture: "Philippians 2:3 - 'Do nothing out of selfish ambition or vain conceit.'"
      },
      {
        id: 'B',
        text: "Speak up in the moment: 'Thank you, but that specific idea actually came from [Intern]. I just helped implement it.'",
        type: 'spirit-led',
        analysis: "This requires Humility and Peace (security in your own worth). It honors the truth and elevates the humble.",
        scripture: "Proverbs 27:2 - 'Let someone else praise you, and not your own mouth.'"
      },
      {
        id: 'C',
        text: "Accept the praise. You led the team, so the responsibility and credit ultimately fall to you anyway.",
        type: 'legalistic',
        analysis: "This relies on a technicality of hierarchy to mask pride. It fails to exhibit the fruit of Goodness.",
        scripture: "James 4:6 - 'God opposes the proud but shows favor to the humble.'"
      }
    ]
  },
  {
    id: 4,
    title: "The Digital Rebuttal",
    fruit: "Gentleness & Patience",
    context: "Social Media",
    dilemma: "Someone posts a comment on your church's page attacking your faith with a logic flaw you can easily dismantle. You have a witty, crushing rebuttal ready that would definitely get likes and shut them down.",
    options: [
      {
        id: 'A',
        text: "Post the rebuttal. Truth must be defended, and they opened the door for debate.",
        type: 'legalistic',
        analysis: "Winning the argument often means losing the soul. 'Righteousness' without Gentleness can become arrogance.",
        scripture: "1 Peter 3:15 - 'Always be prepared to give an answer... but do this with gentleness and respect.'"
      },
      {
        id: 'B',
        text: "Ignore it completely to avoid conflict, even though others might be confused by their comment.",
        type: 'permissive',
        analysis: "Silence is sometimes wise, but if done out of fear, it misses an opportunity to show the grace of God.",
        scripture: "2 Timothy 2:23 - 'Don't have anything to do with foolish and stupid arguments, because you know they produce quarrels.'"
      },
      {
        id: 'C',
        text: "Reply with a kind clarification that addresses the misunderstanding without attacking their intelligence.",
        type: 'spirit-led',
        analysis: "This exhibits Patience and Gentleness. It prioritizes the person over the platform.",
        scripture: "Proverbs 15:1 - 'A gentle answer turns away wrath, but a harsh word stirs up anger.'"
      }
    ]
  },
  {
    id: 5,
    title: "The Homeless Request",
    fruit: "Generosity & Wisdom",
    context: "Stewardship",
    dilemma: "A homeless man asks you for cash. You notice he smells strongly of alcohol. You have $20 in your pocket.",
    options: [
      {
        id: 'A',
        text: "Give him the $20. Jesus said 'Give to everyone who asks.' It's not your job to judge how he spends it.",
        type: 'permissive',
        analysis: "While generous, this lacks wisdom. Enabling self-destruction isn't true love, though the heart to give is good.",
        scripture: "Matthew 10:16 - 'Be as shrewd as snakes and as innocent as doves.'"
      },
      {
        id: 'B',
        text: "Refuse to give anything. 'If a man will not work, he shall not eat.' You won't support sin.",
        type: 'legalistic',
        analysis: "This ignores the complexity of poverty and addiction. It lacks the compassion of Christ.",
        scripture: "1 John 3:17 - 'If anyone has material possessions and sees a brother or sister in need but has no pity on them, how can the love of God be in that person?'"
      },
      {
        id: 'C',
        text: "Offer to buy him a hot meal nearby and sit with him for a few minutes.",
        type: 'spirit-led',
        analysis: "This addresses the immediate human need (hunger and dignity) without directly funding potential harm. It requires more time/effort than just cash.",
        scripture: "James 2:15-16 - 'Suppose a brother or a sister is without clothes and daily food...'"
      }
    ]
  },
  {
    id: 6,
    title: "The Toxic Reconciliation",
    fruit: "Forgiveness & Wisdom",
    context: "Family Boundaries",
    dilemma: "An estranged parent who was abusive in your childhood wants to visit your own children. They claim to have changed, but you haven't seen consistent proof of it over time.",
    options: [
      {
        id: 'A',
        text: "Let them visit. The Bible says 'Honor your father and mother.' You must open the door to obey God.",
        type: 'legalistic',
        analysis: "Honor does not mean exposing the vulnerable to potential harm. Forgiveness is a command; reconciliation is conditional on trust.",
        scripture: "Proverbs 22:3 - 'The prudent see danger and take refuge, but the simple keep going and pay the penalty.'"
      },
      {
        id: 'B',
        text: "Allow the visit because you feel guilty saying no and want to be a 'good Christian.'",
        type: 'permissive',
        analysis: "Acting out of guilt or fear is not Spirit-led. It bypasses wisdom for the sake of emotional relief.",
        scripture: "Galatians 1:10 - 'Am I now trying to win the approval of human beings, or of God?'"
      },
      {
        id: 'C',
        text: "Forgive them in your heart, but meet them alone in a public place first. Explain that trust must be rebuilt before they see the kids.",
        type: 'spirit-led',
        analysis: "This protects the vulnerable (wisdom) while keeping the door open for restoration (hope). It separates forgiveness from access.",
        scripture: "Proverbs 4:23 - 'Above all else, guard your heart, for everything you do flows from it.'"
      }
    ]
  },
  {
    id: 7,
    title: "The 'Optimistic' Report",
    fruit: "Truth & Courage",
    context: "Workplace Integrity",
    dilemma: "Your boss asks you to present projected sales figures as 'confirmed' to help the company secure a vital loan. He argues that it's for the greater good of saving everyone's jobs.",
    options: [
      {
        id: 'A',
        text: "Do it. You need to submit to authority, and saving jobs is a noble cause.",
        type: 'permissive',
        analysis: "This uses a 'good outcome' to justify a dishonest means. It compromises your witness for security.",
        scripture: "Proverbs 12:22 - 'The Lord detests lying lips, but he delights in people who are trustworthy.'"
      },
      {
        id: 'B',
        text: "Publicly refuse in the meeting and threaten to quit. Lying is a sin, period.",
        type: 'legalistic',
        analysis: "While the stance on truth is right, the method lacks wisdom and respect. It burns bridges unnecessarily.",
        scripture: "Colossians 4:6 - 'Let your conversation be always full of grace, seasoned with salt...'"
      },
      {
        id: 'C',
        text: "Appeal to the boss privately beforehand. 'I want us to succeed, but I can't lie. Can we present these as 'high-probability projections' instead?'",
        type: 'spirit-led',
        analysis: "This offers a solution that honors truth while respecting the boss's goal. It shows integrity and courage.",
        scripture: "Ephesians 4:15 - 'Instead, speaking the truth in love, we will grow to become in every respect the mature body of him who is the head, that is, Christ.'"
      }
    ]
  },
  {
    id: 8,
    title: "The Unbelieving Date",
    fruit: "Faithfulness & Wisdom",
    context: "Relationships",
    dilemma: "You are single and want to be married. A kind, moral, attractive non-believer asks you out. You connect well on everything except faith.",
    options: [
      {
        id: 'A',
        text: "Go out with them. Maybe you can win them to Christ through the relationship ('Missionary Dating').",
        type: 'permissive',
        analysis: "This ignores the biblical warning about spiritual mismatch. It prioritizes present loneliness over future spiritual health.",
        scripture: "Amos 3:3 - 'Do two walk together unless they have agreed to do so?'"
      },
      {
        id: 'B',
        text: "Reject them coldly. 'I don't date heathens.'",
        type: 'legalistic',
        analysis: "This protects your heart but fails to show the love of Christ to an outsider. It is self-righteous.",
        scripture: "1 Peter 2:17 - 'Show proper respect to everyone...'"
      },
      {
        id: 'C',
        text: "Decline the date politely, explaining that shared faith is your essential foundation, but offer genuine friendship if appropriate.",
        type: 'spirit-led',
        analysis: "This honors God's design for marriage (Faithfulness) while treating the other person with dignity and kindness.",
        scripture: "2 Corinthians 6:14 - 'Do not be yoked together with unbelievers.'"
      }
    ]
  },
  {
    id: 9,
    title: "The Sunday Crisis",
    fruit: "Mercy & Boundaries",
    context: "Sabbath Rest",
    dilemma: "It is your Sabbath (day of rest) and you are burnt out. A church acquaintance calls wanting to vent for hours about a chronic, non-emergency issue.",
    options: [
      {
        id: 'A',
        text: "Pick up and listen for two hours, even though you are exhausted and resentful.",
        type: 'permissive',
        analysis: "This looks like service but is actually 'people-pleasing.' It violates the command to rest and leads to burnout.",
        scripture: "Mark 2:27 - 'The Sabbath was made for man, not man for the Sabbath.'"
      },
      {
        id: 'B',
        text: "Ignore the call completely. The Sabbath is holy law and you shouldn't work.",
        type: 'legalistic',
        analysis: "This protects the day but may lack compassion if the person is truly hurting.",
        scripture: "Luke 14:5 - 'If one of you has a child or an ox that falls into a well on the Sabbath day, will you not immediately pull it out?'"
      },
      {
        id: 'C',
        text: "Answer briefly: 'I care about you. I'm taking a Sabbath rest today to recharge, but let's talk tomorrow when I can give you my full attention.'",
        type: 'spirit-led',
        analysis: "This balances Mercy (connecting) with Boundaries (rest). It allows for sustainable ministry.",
        scripture: "Matthew 11:28 - 'Come to me, all you who are weary and burdened, and I will give you rest.'"
      }
    ]
  },
  {
    id: 10,
    title: "The Expensive Mistake",
    fruit: "Integrity & Faithfulness",
    context: "Daily Life",
    dilemma: "A waiter at a large chain restaurant forgets to charge you for your expensive entree. The bill is $30 less than it should be.",
    options: [
      {
        id: 'A',
        text: "Keep quiet. It's a huge company, they won't miss it. Consider it a 'blessing from God.'",
        type: 'permissive',
        analysis: "Attributing an error to God's blessing is dangerous. Integrity requires honesty even when no one is watching.",
        scripture: "Proverbs 11:1 - 'The Lord detests dishonest scales, but accurate weights find favor with him.'"
      },
      {
        id: 'B',
        text: "Make a scene, scolding the waiter for their incompetence while paying the full amount.",
        type: 'legalistic',
        analysis: "You paid the debt but failed in love. Your 'righteousness' humiliated someone else.",
        scripture: "James 1:20 - 'Human anger does not produce the righteousness that God desires.'"
      },
      {
        id: 'C',
        text: "Quietly point out the error to the waiter and pay the full amount.",
        type: 'spirit-led',
        analysis: "This is true Integrity. It honors the worker and the business, regardless of size.",
        scripture: "Luke 16:10 - 'Whoever can be trusted with very little can also be trusted with much.'"
      }
    ]
  },
  {
    id: 11,
    title: "The Gossip Circle",
    fruit: "Love & Courage",
    context: "Social Circle",
    dilemma: "A friend shares a 'concern' about another friend that sounds like gossip. 'I'm just telling you this so you know how to pray for them.'",
    options: [
      {
        id: 'A',
        text: "Listen eagerly. It's for prayer, after all, and you want to be informed.",
        type: 'permissive',
        analysis: "Dressing gossip up as prayer request doesn't make it holy. Listening makes you a participant.",
        scripture: "Proverbs 20:19 - 'A gossip betrays a confidence; so avoid anyone who talks too much.'"
      },
      {
        id: 'B',
        text: "Yell 'Stop! You are sinning!' and storm out of the room.",
        type: 'legalistic',
        analysis: "While the stance against gossip is right, the reaction lacks the gentleness needed to correct a brother or sister.",
        scripture: "Galatians 6:1 - 'Restore that person gently.'"
      },
      {
        id: 'C',
        text: "Gently interject: 'I'm uncomfortable discussing this without them here. Have you spoken to them directly about this?'",
        type: 'spirit-led',
        analysis: "This shuts down the gossip (Love for the victim) while correcting the speaker (Love for the sinner).",
        scripture: "Matthew 18:15 - 'If your brother or sister sins, go and point out their fault, just between the two of you.'"
      }
    ]
  },
  {
    id: 12,
    title: "The Generous Offer",
    fruit: "Peace & Priorities",
    context: "Career",
    dilemma: "You are offered a promotion that doubles your salary but requires working 60 hours a week and traveling often, taking you away from your young family and church community.",
    options: [
      {
        id: 'A',
        text: "Take it immediately. God wants you to prosper, and the money will help the family.",
        type: 'permissive',
        analysis: "This prioritizes material gain over relational health. It assumes money is the primary way to bless a family.",
        scripture: "Mark 8:36 - 'What good is it for someone to gain the whole world, yet forfeit their soul?'"
      },
      {
        id: 'B',
        text: "Reject it because 'money is the root of all evil' and ambition is worldly.",
        type: 'legalistic',
        analysis: "Work is good, and provision is a duty. Rejecting it based on a fear of money is not biblical wisdom.",
        scripture: "1 Timothy 6:10 - 'For the love of money is a root of all kinds of evil.' (Note: Love of money, not money itself)."
      },
      {
        id: 'C',
        text: "Pray and discuss with your spouse. If the cost to your primary vocation (family/faith) is too high, decline it, trusting God to provide another way.",
        type: 'spirit-led',
        analysis: "This weighs priorities in the light of eternity. It acknowledges that success is not just financial.",
        scripture: "Matthew 6:33 - 'But seek first his kingdom and his righteousness, and all these things will be given to you as well.'"
      }
    ]
  },
  {
    id: 13,
    title: "The Personal Offense",
    fruit: "Patience & Forgiveness",
    context: "Church Life",
    dilemma: "A church member makes a rude, critical comment about your parenting style in front of others. You are hurt and embarrassed.",
    options: [
      {
        id: 'A',
        text: "Say nothing, smile, but withdraw from the community and avoid them at all costs.",
        type: 'permissive',
        analysis: "Harboring secret resentment destroys community. Withdrawal is a self-protective reaction, not a redemptive one.",
        scripture: "Hebrews 12:15 - 'See to it that no one falls short of the grace of God and that no bitter root grows up...'"
      },
      {
        id: 'B',
        text: "Quote scripture at them about 'judging others' to put them in their place.",
        type: 'legalistic',
        analysis: "Using the Bible as a weapon for defense usually creates more conflict. It is retaliation disguised as piety.",
        scripture: "Romans 12:17 - 'Do not repay anyone evil for evil.'"
      },
      {
        id: 'C',
        text: "Choose to 'overlook the offense' (Proverbs 19:11). If it continues to bother you, address it gently and privately to restore the relationship.",
        type: 'spirit-led',
        analysis: "This shows maturity. It covers sin with love but addresses it if it threatens the relationship.",
        scripture: "Proverbs 19:11 - 'A person’s wisdom yields patience; it is to one’s glory to overlook an offense.'"
      }
    ]
  },
  {
    id: 14,
    title: "The Artistic Integrity",
    fruit: "Self-Control & Witness",
    context: "Vocation",
    dilemma: "You are a graphic designer. A client wants a design that isn't pornographic but uses manipulative 'sex sells' tactics that make you uncomfortable.",
    options: [
      {
        id: 'A',
        text: "Do it. It's just a job, and you aren't the one looking at it or responsible for the ad strategy.",
        type: 'permissive',
        analysis: " compartmentalizing faith from work denies the Lordship of Christ over all areas of life.",
        scripture: "1 Corinthians 10:31 - 'So whether you eat or drink or whatever you do, do it all for the glory of God.'"
      },
      {
        id: 'B',
        text: "Fire the client immediately and tell them they are perverts promoting filth.",
        type: 'legalistic',
        analysis: "Condemnation pushes people away from the light. It burns a bridge for future witness.",
        scripture: "Colossians 4:5 - 'Be wise in the way you act toward outsiders; make the most of every opportunity.'"
      },
      {
        id: 'C',
        text: "Decline this specific project respectfully. 'This direction doesn't align with my personal values, but I can help with a different concept.'",
        type: 'spirit-led',
        analysis: "This maintains a clear conscience while remaining professional and kind. It is a witness of conviction.",
        scripture: "Acts 24:16 - 'So I strive always to keep my conscience clear before God and man.'"
      }
    ]
  }
];

const FruitSpiritChallenge: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<Option | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState({ spirit: 0, legal: 0, permissive: 0 });
  const [showSummary, setShowSummary] = useState(false);

  const currentScenario = SCENARIOS[currentIndex];

  const handleSelect = (option: Option) => {
    setSelectedOption(option);
    setIsAnswered(true);
    
    setScore(prev => ({
      spirit: prev.spirit + (option.type === 'spirit-led' ? 1 : 0),
      legal: prev.legal + (option.type === 'legalistic' ? 1 : 0),
      permissive: prev.permissive + (option.type === 'permissive' ? 1 : 0),
    }));
  };

  const handleNext = () => {
    if (currentIndex < SCENARIOS.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setIsAnswered(false);
      setSelectedOption(null);
    } else {
      setShowSummary(true);
    }
  };

  const reset = () => {
    setCurrentIndex(0);
    setScore({ spirit: 0, legal: 0, permissive: 0 });
    setShowSummary(false);
    setIsAnswered(false);
    setSelectedOption(null);
  };

  if (showSummary) {
    return (
      <div className="w-full h-full bg-slate-50 flex flex-col items-center justify-center p-8">
        <div className="bg-white p-10 rounded-3xl shadow-xl max-w-2xl w-full border border-slate-200">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
              <Sprout size={40} />
            </div>
            <h2 className="text-3xl font-serif font-bold text-slate-800">Growth Assessment</h2>
            <p className="text-slate-500 mt-2">How you navigated the grey areas.</p>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-10">
            <div className="text-center p-4 bg-green-50 rounded-xl border border-green-100">
              <div className="text-3xl font-bold text-green-700">{score.spirit}</div>
              <div className="text-xs font-bold uppercase tracking-wider text-green-600 mt-1">Spirit-Led</div>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-xl border border-red-100">
              <div className="text-3xl font-bold text-red-700">{score.legal}</div>
              <div className="text-xs font-bold uppercase tracking-wider text-red-600 mt-1">Rigid</div>
            </div>
            <div className="text-center p-4 bg-yellow-50 rounded-xl border border-yellow-100">
              <div className="text-3xl font-bold text-yellow-700">{score.permissive}</div>
              <div className="text-xs font-bold uppercase tracking-wider text-yellow-600 mt-1">Passive</div>
            </div>
          </div>

          <div className="space-y-4 mb-8">
            <h3 className="font-bold text-slate-700 border-b pb-2">Pastoral Reflection</h3>
            {score.spirit >= SCENARIOS.length - 2 ? (
              <p className="text-slate-600 leading-relaxed">
                You demonstrated deep spiritual maturity, consistently finding the difficult balance between truth and love. You prioritized restoration over punishment and integrity over comfort.
              </p>
            ) : score.legal > score.permissive ? (
              <p className="text-slate-600 leading-relaxed">
                You have a strong sense of justice and truth, which is admirable. However, be careful not to let the letter of the law crush the spirit of mercy. Truth without love can be harsh.
              </p>
            ) : (
              <p className="text-slate-600 leading-relaxed">
                You have a kind heart that seeks peace. However, be careful that your desire to avoid conflict doesn't compromise integrity. Sometimes love requires a difficult conversation.
              </p>
            )}
          </div>

          <button 
            onClick={reset}
            className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition"
          >
            <RefreshCw size={18} /> Restart Reflection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col md:flex-row bg-slate-100 font-sans">
      {/* Sidebar / Tree Visual */}
      <div className="md:w-80 bg-slate-900 text-white p-8 flex flex-col justify-between shrink-0">
        <div>
          <div className="flex items-center gap-3 mb-8 opacity-80">
            <Sprout />
            <span className="font-bold tracking-widest text-sm uppercase">Cultivating Character</span>
          </div>
          
          <h2 className="text-3xl font-serif mb-2">{currentScenario.fruit}</h2>
          <div className="h-1 w-20 bg-blue-500 mb-6"></div>
          
          <p className="text-slate-400 text-sm leading-relaxed italic">
            "But the fruit of the Spirit is love, joy, peace, forbearance, kindness, goodness, faithfulness, gentleness and self-control."
            <br/><span className="not-italic font-bold mt-2 block">- Galatians 5:22-23</span>
          </p>
        </div>

        <div className="space-y-4">
          <div className="text-xs font-bold uppercase tracking-widest text-slate-500">Scenario Context</div>
          <div className="flex items-center gap-3">
             <div className="bg-blue-500/20 p-2 rounded-lg text-blue-400"><Scale size={20} /></div>
             <span className="font-medium">{currentScenario.context}</span>
          </div>
          <div className="w-full bg-slate-800 h-2 rounded-full mt-4">
            <div 
              className="bg-blue-500 h-full rounded-full transition-all duration-500" 
              style={{ width: `${((currentIndex) / SCENARIOS.length) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-grow p-6 md:p-12 overflow-y-auto">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-[32px] shadow-lg border border-slate-200 overflow-hidden">
            <div className="p-8 md:p-10 border-b border-slate-100">
               <div className="flex items-center gap-2 mb-4">
                 <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                   Scenario {currentIndex + 1} of {SCENARIOS.length}
                 </span>
               </div>
               <h3 className="text-2xl font-medium text-slate-800 leading-relaxed">
                 {currentScenario.dilemma}
               </h3>
            </div>

            <div className="p-8 md:p-10 bg-slate-50/50 space-y-4">
               {currentScenario.options.map((opt) => {
                 let statusClass = "bg-white border-slate-200 hover:border-blue-400";
                 
                 if (isAnswered) {
                   if (opt.id === selectedOption?.id) {
                     statusClass = "ring-2 ring-blue-500 border-blue-500 bg-blue-50";
                   } else {
                     statusClass = "opacity-50 border-slate-200";
                   }
                 }

                 return (
                   <button
                    key={opt.id}
                    disabled={isAnswered}
                    onClick={() => handleSelect(opt)}
                    className={`w-full text-left p-6 rounded-2xl border-2 shadow-sm transition-all duration-300 ${statusClass}`}
                   >
                     <div className="flex gap-4">
                       <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border shrink-0 ${isAnswered && opt.id === selectedOption?.id ? 'bg-blue-500 text-white border-blue-500' : 'bg-slate-50 text-slate-400 border-slate-200'}`}>
                         {opt.id}
                       </span>
                       <span className="text-lg text-slate-700">{opt.text}</span>
                     </div>
                   </button>
                 );
               })}
            </div>

            {isAnswered && selectedOption && (
              <div className="p-8 md:p-10 bg-blue-900 text-white animate-in slide-in-from-bottom-10 fade-in duration-500">
                <div className="flex items-start gap-4">
                   {selectedOption.type === 'spirit-led' ? (
                     <Shield className="text-green-400 shrink-0 mt-1" size={28} />
                   ) : selectedOption.type === 'legalistic' ? (
                     <Gavel className="text-red-400 shrink-0 mt-1" size={28} />
                   ) : (
                     <AlertTriangle className="text-yellow-400 shrink-0 mt-1" size={28} />
                   )}
                   
                   <div className="space-y-4">
                      <h4 className="text-xl font-bold">
                        {selectedOption.type === 'spirit-led' ? 'Wisdom & Discernment' : 
                         selectedOption.type === 'legalistic' ? 'Focus: Law over Love' : 'Focus: Conflict Avoidance'}
                      </h4>
                      <p className="text-blue-100 leading-relaxed text-lg">
                        {selectedOption.analysis}
                      </p>
                      <div className="bg-white/10 p-4 rounded-xl border border-white/20 mt-4 flex gap-3 items-center">
                        <BookOpen size={20} className="text-blue-300 shrink-0" />
                        <span className="font-serif italic text-blue-200">{selectedOption.scripture}</span>
                      </div>
                      
                      <div className="pt-6 flex justify-end">
                        <button 
                          onClick={handleNext}
                          className="bg-white text-blue-900 px-8 py-3 rounded-full font-bold hover:bg-blue-50 transition flex items-center gap-2"
                        >
                          {currentIndex < SCENARIOS.length - 1 ? 'Next Scenario' : 'View Summary'} <ArrowRight size={18} />
                        </button>
                      </div>
                   </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FruitSpiritChallenge;
