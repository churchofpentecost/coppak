import type { Metadata } from "next";
import NewsLayout from "../../components/NewsLayout";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { getNewsPosts, formatNewsDate } from "../../data/news";

export const metadata: Metadata = {
  title: "News & Stories | COPPAK.ORG",
  description:
    "News, announcements and stories of faith in action from The Church of Pentecost Pakistan.",
  alternates: { canonical: "/news" },
  openGraph: {
    title: "News & Stories | COPPAK.ORG",
    description:
      "Life, faith and community at The Church of Pentecost Pakistan.",
    url: "/news",
    images: [
      {
        url: "/assets/images/news/youth-pensa-august-2026/rally/rally-19.jpeg?v=20261104",
        width: 2048,
        height: 1365,
      },
    ],
  },
  twitter: { card: "summary_large_image", images: ["/assets/images/news/youth-pensa-august-2026/rally/rally-19.jpeg?v=20261104"] },
};

const stories = [
  {
    category: "Health & compassion",
    title: "Bringing care closer to communities",
    description:
      "Explore how our free medical camps bring healthcare to people who need it.",
    href: "/projects/free-medical-camps",
    image: "/assets/images/coppak/projects/medical-camps/01.jpg",
    alt: "A doctor caring for a patient at a COPPAK medical camp",
  },
  {
    category: "Education",
    title: "Opening doors through learning",
    description:
      "Discover our adult literacy work with women, widows and brick-kiln workers.",
    href: "/projects/adult-literacy",
    image: "/assets/images/coppak/projects/adult-literacy/01.jpg",
    alt: "COPPAK adult literacy programme",
  },
  {
    category: "Community & dignity",
    title: "Standing alongside families",
    description:
      "Learn about the ministry helping families leave bonded labour behind.",
    href: "/projects/brick-kiln-deliverance",
    image: "/assets/images/coppak/projects/brick-kiln/01.jpg",
    alt: "COPPAK gathering with families at a brick kiln",
  },
];

export default function NewsPage() {
  const posts = getNewsPosts();
  const originalAsifCover = existsSync(join(process.cwd(), "public/assets/images/news/asif-breaking-the-chains/IMG_6471.jpeg"));
  const asifCover = originalAsifCover ? "/assets/images/news/asif-breaking-the-chains/IMG_6471.jpeg" : "/assets/images/coppak/projects/brick-kiln/14.jpg";
  return (
    <NewsLayout>
      <section className="news-hero news-hero--editorial news-shell" aria-labelledby="news-title">
        <nav className="news-breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">News &amp; Stories</span>
        </nav>
        <div className="news-hero__panel">
          <p className="news-eyebrow news-hero__eyebrow">THE CHURCH OF PENTECOST PAKISTAN <span aria-hidden="true">/</span> JOURNAL</p>
          <h1 id="news-title">
            Faith in action.<br />
            <em>Stories that matter.</em>
          </h1>
          <div className="news-hero__bottom">
            <p className="news-hero__description">
              Behind every ministry is a human story. Read the latest news,
              testimonies and reports of lives being changed through faith,
              service and compassion across Pakistan.
            </p>
            <a className="news-hero__action" href="#updates-title">
              Explore our latest stories <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>
      <section
        className="news-updates news-shell"
        aria-labelledby="updates-title"
      >
        <div className="news-heading">
          <div>
            <p className="news-eyebrow">FROM OUR CHURCH FAMILY</p>
            <h2 id="updates-title">News & ministry reports</h2>
          </div>
          <a className="news-text-link" href="/events">
            Explore events <span aria-hidden="true">↗</span>
          </a>
        </div>


        {posts.length ? (
          <div className="news-grid news-grid--reports">
            <a className="news-card" href="/news/standing-strong-in-faith-persecution-training">
              <div className="news-card__image">
                <img src="/assets/images/news/persecution-training-november-2024/photo-000.jpg" alt="Theology of Persecution and Discipleship course group photograph" width={800} height={600} loading="lazy" style={{objectFit:"contain",background:"#f0ede6"}} />
              </div>
              <div className="news-card__body">
                <p className="news-eyebrow">Ministry report · Pastoral training</p>
                <time dateTime="2026-12-17">17 December 2026</time>
                <h3>Standing Strong in Faith: Equipping and Strengthening Persecuted Christians in Pakistan</h3>
                <p>In November 2024, 35 pastors received three days of biblical training on persecution and discipleship through a partnership with Voice of the Martyrs Canada.</p>
                <span className="news-text-link">Read story <span aria-hidden="true">↗</span></span>
              </div>
            </a>
            <a className="news-card" href="/news/when-the-church-prays-hope-rises">
              <div className="news-card__image">
                <img src="/assets/images/news/youth-pensa-august-2026/mission/mission-22.jpeg" alt="Young believers gathered in prayer in Lahore" width={1600} height={900} loading="lazy" />
              </div>
              <div className="news-card__body">
                <p className="news-eyebrow">Pastoral reflection · Prayer &amp; hope</p>
                <time dateTime="2026-11-10">10 November 2026</time>
                <h3>When the Church Prays, Hope Rises</h3>
                <p>A reflection by Rev. Dr. Jamil Nasir on Jeremiah 33:3, united prayer, and compassion in action.</p>
                <span className="news-text-link">Read the blog <span aria-hidden="true">↗</span></span>
              </div>
            </a>
            <a className="news-card" href="/news/the-bride-who-stood-upon-the-ashes-of-her-wedding">
              <div className="news-card__image"><img src="/assets/images/news/sahar-story/image2.jpeg" alt="Rev. Dr. Jamil Nasir speaks with Sahar in Jaranwala" width={1430} height={1104} loading="lazy" style={{height:"auto",aspectRatio:"auto",objectFit:"contain"}} /></div>
              <div className="news-card__body">
                <p className="news-eyebrow">Faith in action · Compassion ministry</p>
                <time dateTime="2026-11-10">10 November 2026</time>
                <h3>The Bride Who Stood Upon the Ashes of Her Wedding</h3>
                <p>Sahar’s journey from the destruction of her wedding belongings in Jaranwala to a new beginning of hope, dignity and restoration.</p>
                <span className="news-text-link">Read Sahar’s story <span aria-hidden="true">↗</span></span>
              </div>
            </a>
            <a
              className="news-card news-card--asif"
              href="/news/breaking-the-chains-asif-family-freedom"
            >
              <div className="news-card__image">
                <img src={asifCover} alt={originalAsifCover ? "Asif and his family at the Sheikhupura brick kiln" : "Church of Pentecost Pakistan bonded-labour outreach"} width={1600} height={900} loading="lazy" />
              </div>
              <div className="news-card__body">
                <p className="news-eyebrow">PENTSOS · Humanitarian impact</p>
                <time dateTime="2026-10-27">27 October 2026</time>
                <h3>Breaking the Chains: Asif's Family Finds Freedom</h3>
                <p>Three generations of bonded labour, a documented debt settlement, and a new rickshaw for an independent livelihood.</p>
                <span className="news-text-link">Read story <span aria-hidden="true">↗</span></span>
              </div>
            </a>
            <a className="news-card" href="/news/breaking-the-chains-of-generational-slavery">
              <div className="news-card__image">
                <img src="/assets/images/news/breaking-the-chains-generational-slavery/DJI_0146(1).JPG" alt="Collective wedding celebration at the Sheikhupura brick kiln" width={1600} height={900} loading="lazy" />
              </div>
              <div className="news-card__body">
                <p className="news-eyebrow">Humanitarian impact · Compassion ministry</p>
                <time dateTime="2024-12-06">6 December 2024</time>
                <h3>Breaking the Chains of Generational Slavery: 18 Daughters, 36 Families, and a New Beginning of Hope</h3>
                <p>From the plea of sixteen mothers to a community celebration for eighteen couples, discover COP Pakistan's practical response to generational debt bondage.</p>
                <span className="news-text-link">Read the story <span aria-hidden="true">↗</span></span>
              </div>
            </a>
            {posts.map((post) => (
              <a
                className={`news-card${post.slug === "alpha-leadership-training-pakistan-october-2026" ? " news-card--alpha" : post.slug === "vacation-bible-school-pakistan-2026" ? " news-card--vbs" : ""}`}
                key={post.slug}
                href={`/news/${post.slug}`}
              >
                <div className="news-card__image">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    width={800}
                    height={600}
                    loading="lazy"
                  />
                </div>
                <div className="news-card__body">
                  <p className="news-eyebrow">{post.category}</p>
                  <time dateTime={post.date}>{formatNewsDate(post.date)}</time>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <span className="news-text-link">
                    Read story <span aria-hidden="true">↗</span>
                  </span>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <div className="news-empty">
            <span className="news-empty__icon" aria-hidden="true">
              <i className="far fa-newspaper" />
            </span>
            <div>
              <h3>More from COPPAK, right here.</h3>
              <p>
                New church announcements and ministry reports will appear here.
                In the meantime, explore the work and communities below.
              </p>
            </div>
          </div>
        )}
      </section>
      <section className="news-spotlight news-shell" aria-label="Ministry spotlight">
        <a className="news-feature" href="/outreach/alpha-groups">
          <div className="news-feature__image">
            <img
              src="/assets/images/coppak/outreach/alpha-groups/01.jpg"
              alt="People gathering around tables at an Alpha Pakistan event"
              width={1600}
              height={900}
              fetchPriority="high"
            />
          </div>
          <div className="news-feature__body">
            <p className="news-eyebrow">MINISTRY SPOTLIGHT · ALPHA PAKISTAN</p>
            <h2>
              A space for questions.
              <br />A journey of faith.
            </h2>
            <p>
              Food, conversation and connection. Discover how Alpha brings
              people together to explore the Christian faith.
            </p>
            <span className="news-link">
              Explore Alpha Pakistan <span aria-hidden="true">↗</span>
            </span>
          </div>
        </a>
      </section>
      <section
        className="news-stories news-shell"
        aria-labelledby="stories-title"
      >
        <div className="news-heading">
          <div>
            <p className="news-eyebrow">FAITH IN ACTION</p>
            <h2 id="stories-title">From our ministries</h2>
          </div>
          <p>Meet the work behind our mission.</p>
        </div>
        <div className="news-grid">
          {stories.map((story) => (
            <a className="news-card" key={story.href} href={story.href}>
              <div className="news-card__image">
                <img
                  src={story.image}
                  alt={story.alt}
                  width={800}
                  height={600}
                  loading="lazy"
                />
              </div>
              <div className="news-card__body">
                <p className="news-eyebrow">{story.category}</p>
                <h3>{story.title}</h3>
                <p>{story.description}</p>
                <span className="news-text-link">
                  Explore the ministry <span aria-hidden="true">↗</span>
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>
      <section className="news-connect news-shell">
        <div>
          <p className="news-eyebrow">LET’S STAY CONNECTED</p>
          <h2>
            There’s a place for you
            <br />
            in our church family.
          </h2>
          <p>
            Join a gathering, discover a ministry, or get in touch with our
            team.
          </p>
        </div>
        <div className="news-connect__links">
          <a className="news-button" href="/church-services">
            Join a service <span aria-hidden="true">↗</span>
          </a>
          <a className="news-text-link" href="/contact">
            Contact our team <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>
    </NewsLayout>
  );
}
