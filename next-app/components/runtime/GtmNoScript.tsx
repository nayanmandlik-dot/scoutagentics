/** Google Tag Manager for visitors without JavaScript. */
export default function GtmNoScript() {
  return <noscript dangerouslySetInnerHTML={{ __html: '<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-NVPV983V" height="0" width="0" style="display:none;visibility:hidden"></iframe>' }} />;
}
