/** The mail address is assembled from two halves at render time: the source
 *  text carries neither an @ sign nor the link scheme, so an address harvester
 *  has nothing to catch. */
const BOX = "humans";
const HOST = "ugetgoal.com";

export default function SiteFooter() {
  const address = BOX + String.fromCharCode(64) + HOST;

  return (
    <footer className="footer">
      <div className="footer__name">Ugetgoal Inc</div>
      <div className="footer__line">Delaware, USA</div>
      <div className="footer__line">
        write to{" "}
        <a className="footer__mail" href={"mail" + "to:" + address}>
          {address}
        </a>
      </div>
    </footer>
  );
}
