/** Адрес почты собирается из двух половин в момент отрисовки: в исходном
 *  тексте нет ни знака @, ни схемы ссылки, поэтому сборщику адресов не за что
 *  зацепиться. В макете то же самое делал отдельный скрипт по data-атрибутам. */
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
