import CaseLayout, { CaseFigure } from "@/components/site/CaseLayout";
import sketch from "@assets/cases/photography_website_design/IMG_8598 (1) 1 (2).png";
import references from "@assets/cases/photography_website_design/Screenshot 2026-11-16 at 11.13.14 AM.png";
import layoutExplorations from "@assets/cases/photography_website_design/Screenshot 2026-11-16 at 2.30.34 PM.png";
import innerPage from "@assets/cases/photography_website_design/Screenshot 2026-11-16 at 8.33.51 PM.png";
import portfolioHomepage from "@assets/cases/photography_website_design/unzhakova-full-page 1.png";
import menuDemo from "@assets/cases/photography_website_design/261116 Portfolio Menu.mp4";

export default function Artist() {
  return (
    <CaseLayout
      title="Artist personality into design system"
      titleClassName="artist-case__title"
      meta={
        <span style={{ textTransform: "none" }}>
          Brand Strategy · Visual Identity · Website design
        </span>
      }
      lead="A brand and website that turn a documentary photographer’s personality into a working design system. The visual strategy draws on avant-garde fashion, where deconstruction breaks established forms. Applied to the website, this approach replaces the standard grid with sharp triangular geometry and bold typography. The project covers brand strategy and final website development. This includes a design system drawn from fashion, film, and music and translated into strict rules for typography, layout, and color."
    >
      <section>
        <h2>Challenge</h2>
        <p>
          The project is a portfolio site for a documentary photographer who works in long series
          and brings the seriousness of photojournalism into places that usually get parade
          coverage, such as fashion week backstage, television competitions, and concert tours.
          The website needed to showcase a large collection of photographs while preserving their
          original compositions, proportions, and colors. The images vary significantly in
          brightness and visual complexity, so the design had to provide a consistent environment
          in which every photograph could be seen clearly.
        </p>
        <p>
          At the same time, the task was to build a brand identity that would communicate the
          photographer’s broader artistic vision. This vision is rooted in deconstruction,
          rebellion, and challenging established norms. Equally important is the desire to
          communicate on a sensory, almost bodily level, rather than through intellectual
          interpretation.
        </p>
        <p>
          The central question was how to create a deconstructed sensory environment that would
          keep the photographs in their original state.
        </p>
      </section>
      <section>
        <h2>Strategic Direction</h2>
        <p>
          The brand draws on sources outside photography. Yohji Yamamoto brings the deconstruction
          of form, and Yves Saint Laurent brings sharpness. The SQÜRL soundtrack for Jim Jarmusch’s
          <i> Only Lovers Left Alive</i> brings music in which almost nothing seems to happen while
          a lot is going on, and in which some notes sound wrong although every one of them is
          intended. The artist has been drawing triangles since childhood, and over time the
          triangles have become a recognizable part of the artist’s visual language. The artist
          paints them on black clothing, and although this has nothing to do with a website, it
          carries an intentional sense of “wrongness” that provokes a double-take, which I used as
          a principle for the website design.
        </p>
        <p>
          The central idea is to take the deconstruction of form out of fashion and apply it to
          the form of the website. Websites are commonly assembled from rectangles that fill the
          screen like blocks, but this site uses a deconstructed structure built from triangles.
          The idea was to make the site look like hand-painted clothing, which is imprecise,
          imperfect, a little crooked, and never quite the same twice. Like that clothing, the site
          challenges what people are used to and is built to raise questions rather than to look
          perfect.
        </p>
        <p>
          Three principles follow from this idea. The site is minimal in the number of elements
          but complex in how they relate, so the eye has places to linger. Familiar order is broken
          on purpose, which means that elements are not aligned to one another and no two of them
          repeat exactly. The homepage speaks to feeling before information, so visitors meet
          images and mood first and facts later.
        </p>
        <p>
          This last principle has a price. Information is harder to reach, because the biography,
          contacts, and links are moved from the header to the footer, and a visitor who came for
          facts has to scroll for them.
        </p>
      </section>
      <CaseFigure
        className="artist-case__figure"
        src={references}
        alt="A collage of avant-garde fashion and graphic design references used during visual research."
        label="Visual references"
      />

      <section>
        <h2>Layout</h2>
        <p>
          To find a way to deconstruct the layout, I looked through many references on Pinterest,
          especially from avant-garde fashion, to see how designers changed the form of clothing
          and how they kept garments functional. I was looking for an idea of how to get rid of the
          rectangular layout and how to place ordinary website elements — name, description,
          featured projects, and links to other pages — while breaking the expected order.
        </p>
        <p>
          First, I worked on the way to present featured projects. They are usually built from a
          title, a short description, and a single cover image, and I decided to keep this
          structure but find my own way to show it.
        </p>
        <p>
          I tried long descriptions, because these are documentary projects and they usually
          require some information. But the photographs then started to conflict with the long
          text, and I had to decide what to keep: the overall sharp, deconstructed graphic feeling
          or enough substance to understand each documentary project better. The choice was
          between the overall impression and the understanding of a single project. I chose the
          overall impression and built the page on graphics, cutting the texts aggressively.
        </p>
        <p>
          I tried multiple images, such as a mosaic, a photo strip, and a hero image with
          supporting thumbnails, as well as a single image. Multiple images added information
          about the project but made the page too overloaded to take in at a glance, so I leaned
          toward a single image. It would make the page minimal in the number of elements but
          complex in their relationships, as intended from the beginning.
        </p>
        <CaseFigure
          className="artist-case__figure"
          src={layoutExplorations}
          alt="Four layout explorations for the photographer’s portfolio, testing triangular image crops, project text, and a continuous zigzag line."
          label="Portfolio layout explorations"
        />
        <p>
          I was also searching for a way to clearly show the separation between featured projects,
          so that within a fraction of a second it would be clear where one ends and the next
          begins, without any mess. I tried dividing them with lines and made the lines slanted
          (deconstruction, after all). I tried frames around the photographs, but they did not show
          the connection with the text or the break before the next featured project clearly
          enough.
        </p>
        <p>I didn’t fully like any of it.</p>
        <p>
          Then I took a sheet of paper and a pen and tried drawing it. I imagined that the page was
          a piece of clothing I wanted to paint. I drew a zigzag line down the middle and saw that
          it created unfinished triangles. I decided to place the photographs in triangles sitting
          in those corners of the line. I played with the scale of the line and the triangles, and
          on the third sketch I found a way I liked.
        </p>
        <CaseFigure
          className="artist-case__figure"
          src={sketch}
          alt="Photograph of a hand-drawn portfolio sketch with a zigzag line, triangle, and notes for the page."
          label="Hand-drawn layout sketch"
        />
        <p>In the end, the layout decisions were:</p>
        <ul className="case__bulleted-list">
          <li>a single image per featured project;</li>
          <li>all featured projects connected by a zigzag line that runs through the whole page;</li>
          <li>very short descriptions;</li>
          <li>
            easy separation between projects, because they sit on one line and therefore follow a
            sequence, with only the photo triangle attached to the line and the text placed beside
            it;
          </li>
          <li>
            no borders around the photographs, to keep the single line on the page — the zigzag
            line — as the main accent;
          </li>
          <li>triangles that all differ in shape and size and were originally drawn by hand on paper.</li>
        </ul>
      </section>

      <section>
        <h2>Inner Pages</h2>
        <p>
          In contrast to the homepage, which gives a sensory feeling and an overall impression, all
          the other pages had to present the photographs in their original form and sometimes a
          large amount of text. That is why these pages are built on a very basic layout without
          triangles and with a minimum of elements. On these pages, functionality and ease of use
          come first. They have a plain background, clear navigation elements, and the option to
          open any photograph in full screen, always with a button to close it.
        </p>
      </section>
      <CaseFigure
        className="artist-case__figure"
        src={innerPage}
        alt="Dark portfolio page headed Music, with three documentary photography projects arranged in a row."
        label="Portfolio inner page"
      />

      <section>
        <h2>Navigation</h2>
        <p>
          Since the first screen had to create a sensory feeling and give a quick overall impression
          rather than a number of separate pieces of information, the navigation could not look
          like a simple line of section names. I decided to split the navigation into two parts:
        </p>
        <ul>
          <li>one guides visitors between the areas of the photographer’s work;</li>
          <li>the other links to service information, such as contacts or a description.</li>
        </ul>
        <p>
          I placed only the first navigation on the first screen. As a result, the first screen
          immerses visitors in photography, demonstrates the approach, describes very little, and
          only lets them go deeper into the photo projects. The service navigation is placed in the
          footer.
        </p>
        <p>
          The second unconventional decision was to turn the menu items ninety degrees so that
          they stand like books on a shelf, with titles running along the spines, and a reader has
          to tilt their head to read them. The items are set close together and slightly paler than
          the rest of the page, so they take little space and stay less noticeable while still
          being present. This makes them harder to read, so on hover the space between them expands
          and each item becomes readable and clickable.
        </p>
      </section>
      <figure className="plane plane--clear case__figure artist-case__figure case__video">
        <video
          src={menuDemo}
          controls
          playsInline
          preload="metadata"
          aria-label="Video demonstration of the portfolio menu"
        />
        <figcaption className="plane__label case__figure-caption">Portfolio menu interaction</figcaption>
      </figure>

      <section>
        <h2>Typography</h2>
        <p>
          I wanted text to function as an integral component of the composition rather than simply
          deliver information, so that removing it would make the design fall apart. Much of the
          inspiration came from posters where type works as a design element. I looked at
          typefaces, letterforms, and text sizes, and in the end I bought a distinctive
          architectural typeface specifically for this site. Its sharp, geometric lines reinforce
          the angular visual language of the layout, and the relationship between typography,
          negative space, and irregular geometry creates visual complexity without additional
          decorative elements.
        </p>
      </section>

      <section>
        <h2>Color</h2>
        <p>
          Because the photographs are in color, the palette stays between black and white so that
          the background never shifts their colors. However, the choice was not simply between
          black and white. I explored different levels of contrast, shades of gray, and the
          balance between dark and light elements. The final palette combines a near-black
          charcoal background, white typography, subtle gray lines, and metallic silver accents.
          The slightly softened black creates a less aggressive contrast than pure black, while
          the metallic tones contribute to the sharp, atmospheric character of the identity. In
          the end, I added turquoise handwritten texts for the featured project descriptions, as
          a “wrong” color in this black-and-white palette.
        </p>
      </section>
      <CaseFigure
        className="artist-case__figure"
        src={portfolioHomepage}
        alt="Full-page view of the photographer’s portfolio homepage, arranged around a hand-drawn zigzag and triangular image panels."
        label="Portfolio website, full-page view"
      />

      <section>
        <h2>Website Development</h2>
        <p>
          The finished site turned out very simple. Once the decisions about layout, typography,
          color, and navigation were made, assembling the homepage was easy, because it rests on a
          single flat background and has no extra effects. The only part that took real effort was
          positioning the triangles so that they would not shift out of place.
        </p>
        <p>
          I built the site with AI tools. I gave my paper sketch to AI models and asked them to
          turn it into layout code, and then I developed the code further with Claude Code. The
          code is stored on GitHub, which feeds it into Replit, where the site is hosted.
        </p>
      </section>

      <section>
        <h2>Mobile Version</h2>
        <p>
          On mobile, I moved the texts from the side of the triangles to below them. The texts now
          lie on top of the zigzag line and overlap it, and I left this overlap in place on purpose,
          because I wanted the literal layering to create a sense of physical space.
        </p>
        <p>
          The only thing I added was extra spacing between the featured projects. Each text sits
          close under its triangle, so it reads as attached to it even though it does not touch it,
          and below the text there is a larger empty gap before the next project begins. This gap
          is what separates one project from the next.
        </p>
        <p>
          The rotated navigation on the home screen stays the same on mobile and sits in one of
          the bends of the zigzag line, but it works differently. A phone has no hover, and it is
          impossible to hit a single item with a finger, so the whole menu works as one button.
          Tapping it opens a full-screen list of menu items. It works like a hamburger menu but
          does not look like one.
        </p>
      </section>
    </CaseLayout>
  );
}
