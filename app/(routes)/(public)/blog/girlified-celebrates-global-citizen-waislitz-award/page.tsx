'use client';

import {
  BlogArticleShell,
  BodyImage,
  BodyText,
} from '@/core/components/blog/plain_article';

const GlobalCitizenWaislitzAwardVomOutreachPage = () => {
  return (
    <BlogArticleShell
      hero={{
        imageSrc: '/images/blog/girlified-x-global-citizen/hero.jpg',
        imageAlt:
          'Girlified team and participants at the Global Citizen Waislitz Award menstrual health outreach in Vom, Plateau State',
        title:
          'Girlified Celebrates Global Citizen Waislitz Award with Menstrual Health Outreach in Vom, Plateau State',
        badge: 'Impact',
        date: '3 December 2026',
        readTime: '5 min read',
        objectPosition: 'center center',
      }}
    >
      <BodyText>
        In celebration of the Global Citizen Waislitz Award won by our Co-founder and Chief Executive
        Officer, Oghenekevwe William Emadago, Girlified partnered with Naza Agape Foundation to
        organise a menstrual health and women&apos;s health education outreach for 247 young women
        and girls in Vom, Plateau State, Nigeria, redefining women&apos;s health and menstrual
        hygiene through community action.
      </BodyText>

      <BodyText>
        This program was an opportunity for us to celebrate this global recognition by taking our
        impact directly into the communities we serve. For us, recognition means more when it
        translates into tangible change in the lives of women and girls, particularly those who face
        barriers to accessing essential menstrual health information and products.
      </BodyText>

      <BodyImage
        src="/images/blog/girlified-x-global-citizen/hall_1.jpg"
        alt="Interactive menstrual health learning session with young women and girls in Vom, Plateau State"
        caption="Interactive learning sessions covering menstrual hygiene, women's health, and sexual and reproductive health education."
      />

      <BodyText>
        During the programme, we held interactive learning sessions covering menstrual hygiene,
        women&apos;s health, and sexual and reproductive health education. We discussed the
        importance of safe and hygienic menstrual practices, addressed common misconceptions
        surrounding menstruation, and explored how menstrual health is connected to broader
        reproductive and sexual health. We also encouraged participants to ask questions, share their
        experiences, and become more confident in making informed decisions about their health.
      </BodyText>

      <BodyImage
        src="/images/blog/girlified-x-global-citizen/hall_2.jpg"
        alt="Girlified sanitary pads prepared for distribution during the outreach in Vom"
        caption="Introducing the Girlified Pad and demonstrating flexible access channels that keep financial barriers from standing in the way of menstrual dignity."
      />

      <BodyText>
        We introduced many of the girls to the Girlified Pad, explaining its benefits and
        demonstrating how our different access channels make it possible for women and girls to
        obtain menstrual products even when they cannot afford to pay immediately. Through our
        flexible access model, we are working to ensure that financial limitations do not become a
        barrier to menstrual dignity.
      </BodyText>

      <BodyText>
        Beyond menstrual products, we also shared our ongoing work to develop advanced menstrual and
        women&apos;s health solutions. Our ambition is to go beyond addressing period poverty and
        contribute to solving broader challenges affecting women&apos;s reproductive and
        gynaecological health through research, innovation, and technology. We also showed the girls
        how AI, cloud-based technologies, and geolocation technologies have increased their access to
        our pads.
      </BodyText>

      <BodyImage
        src="/images/blog/girlified-x-global-citizen/hall_3.jpg"
        alt="Participants and organizers celebrating the Girlified and Global Citizen Waislitz Award outreach outdoors in Vom"
        caption="We concluded the outreach by distributing Girlified sanitary pads to all 247 participants."
      />

      <BodyText>
        We concluded the outreach by distributing Girlified sanitary pads to participants. The
        gratitude, enthusiasm, and engagement we received from the girls reinforced why this work
        matters. More importantly, we hope that the knowledge shared will travel beyond the 247
        participants, as they take what they have learned back to their friends, families, and
        communities, becoming menstrual health advocates and champions in their own right.
      </BodyText>

      <BodyText>
        We are deeply grateful to Global Citizen and the Waislitz Foundation for supporting our work
        and making initiatives like this possible. This recognition strengthens our commitment to
        reaching more underserved women and girls, expanding access to essential menstrual health
        products, and building a future where every girl can manage her period with dignity and
        confidence, and without financial barriers.
      </BodyText>
    </BlogArticleShell>
  );
};

export default GlobalCitizenWaislitzAwardVomOutreachPage;
