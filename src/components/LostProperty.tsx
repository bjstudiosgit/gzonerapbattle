import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, X, Gavel, UserRound, RefreshCw, Check, ExternalLink } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { museumItems, type MuseumItem } from '../data/museum';
import { getBackstageSession, watchBackstageSession, type BackstageSession } from '../lib/backstage';
import { auctionOpen, getMuseumAuctions, minimumBid, money, placeMuseumBid, rememberMuseumItem, type MuseumAuction } from '../lib/museumAuctions';
import MuseumArt, { getMuseumItemReference, gravePhotos, revisionSheetPhotos, trickyyPropMoneyPhotos } from './MuseumArt';
import './museum.css';

const restricted = (item: MuseumItem) => /\bcrack\b/i.test(item.name);
const dateLabel = (date: string) => new Date(date).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/London' });

export default function LostProperty() {
  const [params, setParams] = useSearchParams();
  const selected = museumItems.find(item => item.id === params.get('item'));
  const [session, setSession] = useState<BackstageSession | null>(null);
  const [authChecking, setAuthChecking] = useState(true);
  const [authError, setAuthError] = useState('');
  const [auctions, setAuctions] = useState<MuseumAuction[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [retry, setRetry] = useState(0);
  const [now, setNow] = useState(Date.now());
  const [photoIndex, setPhotoIndex] = useState(0);
  const offset = useRef(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let active = true;
    const apply = (next: BackstageSession | null) => { if (active) { setSession(next); setAuthChecking(false); setAuthError(''); } };
    const stop = watchBackstageSession(apply);
    getBackstageSession().then(apply).catch(() => { if (active) { setAuthChecking(false); setAuthError('We couldn’t check your membership. Refresh the page to try again.'); } });
    return () => { active = false; stop(); };
  }, []);

  useEffect(() => {
    let active = true;
    let inFlight = false;
    setLoading(true);
    setAuctions([]);
    async function refresh() {
      if (inFlight || document.hidden) return;
      inFlight = true;
      try {
        const next = await getMuseumAuctions();
        if (active) {
          if (next[0]) offset.current = Date.parse(next[0].server_time) - Date.now();
          setNow(Date.now() + offset.current); setAuctions(next); setLoadError('');
        }
      } catch (cause) { if (active) setLoadError(cause instanceof Error ? cause.message : 'Bids couldn’t load.'); }
      finally { inFlight = false; if (active) setLoading(false); }
    }
    void refresh();
    const interval = window.setInterval(refresh, 15000);
    const tick = window.setInterval(() => setNow(Date.now() + offset.current), 1000);
    document.addEventListener('visibilitychange', refresh);
    return () => { active = false; window.clearInterval(interval); window.clearInterval(tick); document.removeEventListener('visibilitychange', refresh); };
  }, [session?.user.id, retry]);

  useEffect(() => {
    if (selected && !dialog.current?.open) dialog.current?.showModal();
    if (!selected && dialog.current?.open) dialog.current?.close();
    if (!selected) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; opener.current?.focus(); };
  }, [selected?.id]);

  const close = useCallback(() => setParams(current => { const next = new URLSearchParams(current); next.delete('item'); return next; }, { preventScrollReset: true }), [setParams]);
  function open(item: MuseumItem, button: HTMLElement) {
    opener.current = button;
    setPhotoIndex(0);
    setParams({ item: item.id }, { preventScrollReset: true });
  }
  const activeAuction = auctions.find(auction => auction.item_id === selected?.id);
  const detailPhotos = selected?.name === 'Key Stage 2 English Revision Sheets' ? revisionSheetPhotos : selected?.name === 'Mock headstone photograph bearing Btizz’s name' ? gravePhotos : selected?.name === 'GZone £10 Prop Money' ? trickyyPropMoneyPhotos : null;
  const availableItems = museumItems.filter(item => !restricted(item));
  const unavailableItems = museumItems.filter(restricted);
  function renderItem(item: MuseumItem) {
    const auction = auctions.find(entry => entry.item_id === item.id);
    const openNow = !restricted(item) && auctionOpen(auction, now);
    const policeExhibit = restricted(item);
    return <button key={item.id} className="gbay-item" onClick={event => open(item, event.currentTarget)} aria-label={`View ${item.name}${openNow ? ' and bid' : ''}`}>
      <div className="gbay-exhibit-image"><MuseumArt item={item} photo={auction?.image_url} />
      {policeExhibit && <div className="gbay-met-overlay"><div className="gbay-met-brand"><img src="/museum/met-police-badge.png" alt="" /><span>METROPOLITAN<br />POLICE</span></div><strong>HANDED TO THE<br />MET POLICE</strong></div>}</div>
      {policeExhibit && <p className="gbay-photo-note">No drugs were present at the venue. Deeno used a theatrical prop containing white powder.</p>}
      <div className={`gbay-item-meta${policeExhibit ? ' gbay-item-meta-empty' : ''}`}>{!openNow && !restricted(item) && <span>{loading ? 'Loading bids…' : loadError ? 'Bids unavailable' : auction?.status === 'cancelled' ? 'Withdrawn' : auction ? 'Bidding closed' : /^(Melon|Flowers|Bouquet of Flowers|Balloons|Balloon)$/.test(item.name) ? '' : 'Opening soon'}</span>}</div>
      <h3>{item.name}</h3><p className="gbay-owner">Used by <strong>{item.user}</strong></p><p className="gbay-battle">{item.battleTitle}</p>
      <div className="gbay-item-price">{restricted(item) ? null : <><strong>{money(auction?.current_pence ?? auction?.starting_pence ?? 99)}</strong><span>{auction?.current_pence != null ? `${auction.bid_count} ${auction.bid_count === 1 ? 'bid' : 'bids'}` : 'Starting bid'}</span></>}<ArrowRight size={18} /></div>
      {auction?.is_leading && <p className="gbay-leading"><Check size={13} /> {openNow ? 'You’re leading' : 'Your bid is highest'}</p>}
      {openNow && auction?.ends_at && <p className="gbay-ending">Ends {dateLabel(auction.ends_at)} UK</p>}
    </button>;
  }
  return <main className="gbay-page">
    <Helmet><title>GZone Museum | The Gzone</title><meta name="description" content="The props. The punchlines. Bid on a piece of Gzone history from 99p. Sign in with your Gzone membership and track your bids in settings." /></Helmet>
    <div className="gbay-shell">
      <header className="gbay-header">
        <div className="gbay-brand"><h1>GZone <span>Museum</span><span className="gbay-dot">.</span></h1><span className="gbay-beta">BETA</span></div>
        <div className="gbay-intro"><h2>FIND IT. BID ON IT. EXPLAIN IT LATER.</h2><p>Welcome to the GZone Museum — bid on authentic props used in Gzone battles. Fancy Tymeless’s fake beard, Btizz’s melon, or Gramz’s balloons and flowers? Get involved from <strong>99p</strong>, with bids rising just <strong>20p</strong> at a time. Sign in, pick your piece of Gzone history, and outbid your mates.</p></div>
      </header>
      <div className="gbay-members-strip"><Gavel size={19} />{session && <p>Your bids are saved to your Gzone account.</p>}<Link to="/membership/settings">{session ? 'View my bids' : 'Sign in / join Gzone'} <ArrowRight size={15} /></Link></div>
      <section aria-labelledby="gbay-items-title" className="gbay-catalogue">
        <div className="gbay-section-title"><h2 id="gbay-items-title">FROM THE BATTLES</h2><span>{availableItems.length} props · Season 1</span></div>
        <p className="gbay-photo-note">Explore the props from Gzone battles. Select one for its story and bidding details.</p>
        {loadError && <div className="gbay-notice" role="status"><span>Live bidding is unavailable right now. You can still explore the museum.</span><button onClick={() => setRetry(value => value + 1)}><RefreshCw size={14} /> Retry</button></div>}
        <div className="gbay-grid">{availableItems.map(renderItem)}</div>
      </section>
      {unavailableItems.length > 0 && <section aria-labelledby="gbay-unavailable-title" className="gbay-catalogue gbay-unavailable">
        <div className="gbay-section-title"><h2 id="gbay-unavailable-title">UNAVAILABLE</h2></div>
        <div className="gbay-grid">{unavailableItems.map(renderItem)}</div>
      </section>}
    </div>
    <dialog ref={dialog} onClose={close} onClick={event => { if (event.target === event.currentTarget) close(); }} className="gbay-dialog" aria-labelledby="gbay-lot-title">
      <button className="gbay-close" aria-label="Close item" onClick={close}><X size={22} /></button>
      {selected && <div className="gbay-detail"><div><MuseumArt item={selected} photo={activeAuction?.image_url} imageIndex={photoIndex} />{detailPhotos && !activeAuction?.image_url && <div className="gbay-sheet-gallery" role="group" aria-label={`${selected.name} photos`}>{detailPhotos.map((photo, index) => <button key={photo.src} type="button" className={index === photoIndex ? 'is-selected' : ''} aria-pressed={index === photoIndex} onClick={() => setPhotoIndex(index)}><img src={photo.src} alt="" /><span>{photo.label}</span></button>)}</div>}<p className="gbay-photo-note">{activeAuction?.image_url ? 'See the condition details before bidding.' : selected.name === 'Key Stage 2 English Revision Sheets' ? 'Battle photos showing the sheets in use. See condition details before bidding.' : selected.name === 'Mock headstone photograph bearing Btizz’s name' ? 'Battle and close-up views of the print. See condition details before bidding.' : selected.name === 'GZone £10 Prop Money' ? 'Front and back views of the custom GZone £10 specimen prop note. See condition details before bidding.' : getMuseumItemReference(selected, photoIndex)?.isBattlePhoto ? 'Battle photo showing the prop in use. See condition details before bidding.' : 'Illustration, not a photograph of the actual item.'}</p><Link className="gbay-watch" to={`/battle/${selected.battleSlug}`}>Watch the battle <ExternalLink size={14} /></Link></div><div className="gbay-detail-copy"><h2 id="gbay-lot-title">{selected.name}</h2><p className="gbay-owner">Used by <strong>{selected.user}</strong></p><p className="gbay-battle">{selected.battleTitle}</p>
        {restricted(selected) && <div className="gbay-police-handover"><div><strong>Handed to the Metropolitan Police.</strong><p>The image stays in the museum. The original was handed to the Met.</p></div></div>}
        <BidPanel key={`${selected.id}:${session?.user.id ?? 'guest'}`} item={selected} auction={activeAuction} session={session} checking={authChecking} unavailable={Boolean(loadError) || loading} now={now} onRefresh={() => setRetry(value => value + 1)} />
        {authError && <p role="alert" className="gbay-error">{authError}</p>}
        <dl className="gbay-facts"><div><dt>Condition</dt><dd>{activeAuction?.condition_note ?? 'Condition details to be confirmed by Gzone.'}</dd></div><div><dt>From the battle</dt><dd>{selected.battleDate ?? 'Season 1'}{selected.episode && ` · ${selected.episode}`}</dd></div></dl>
      </div></div>}
    </dialog>
  </main>;
}

function BidPanel({ item, auction, session, checking, unavailable, now, onRefresh }: { item: MuseumItem; auction?: MuseumAuction; session: BackstageSession | null; checking: boolean; unavailable: boolean; now: number; onRefresh: () => void }) {
  const [review, setReview] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const request = useRef<{ amount: number; id: string } | null>(null);
  const open = auctionOpen(auction, now) && !restricted(item);
  const min = auction ? minimumBid(auction) : 99;
  const timingMessage = auction?.status === 'cancelled' ? 'This listing has been withdrawn.' : auction && !open ? Date.parse(auction.starts_at) > now ? `Opens ${dateLabel(auction.starts_at)} UK` : 'Bidding has ended.' : auction?.ends_at ? `Ends ${dateLabel(auction.ends_at)} UK` : null;
  async function submit() {
    if (busy || review === null || !open || unavailable || review !== min) return;
    setBusy(true); setError('');
    if (request.current?.amount !== review) request.current = { amount: review, id: crypto.randomUUID() };
    try {
      await placeMuseumBid(item.id, review, request.current.id);
      setSuccess(`Your ${money(review)} bid has been saved to your account.`);
      setReview(null); request.current = null; onRefresh();
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Your bid couldn’t be confirmed. Please try again.'); onRefresh(); }
    finally { setBusy(false); }
  }
  if (restricted(item)) return <div className="gbay-bid-panel"><strong>A prop. Part of the story.</strong><p>This theatrical prop contained white powder and was used by Deeno to bring his battle narrative to life. It contained no drugs.</p></div>;
  return <div className="gbay-bid-panel">
    <p>{auction?.current_pence != null ? 'Current bid' : 'Starting bid'}</p><div className="gbay-big-price">{money(auction?.current_pence ?? auction?.starting_pence ?? 99)}<span>{auction ? `${auction.bid_count} bids` : 'From 99p'}</span></div>
    {timingMessage && <p className="gbay-ending">{timingMessage}</p>}
    {success && <p className="gbay-success" role="status"><Check size={17} /> {success} <Link to="/membership/settings">View my bids</Link></p>}
    {!auction && !unavailable ? <p>Bidding on this item is opening soon.</p>
      : !session ? <><p className="gbay-signin-copy">Sign in with your Gmail account to place a bid and keep track of it in your account.</p><Link className="gbay-primary" to="/membership" onClick={() => rememberMuseumItem(item.id)}><UserRound size={17} /> {checking ? 'Checking membership…' : 'Sign in / join to bid'} <ArrowRight size={17} /></Link></>
      : unavailable ? <p role="status">Live bidding is unavailable. Please retry from the museum page.</p>
      : !open ? <Link className="gbay-text-link" to="/membership/settings">View your bidding history <ArrowRight size={14} /></Link>
      : auction.is_leading ? <p className="gbay-leading"><Check size={17} /> You hold the highest bid. Follow it in <Link to="/membership/settings">your settings</Link>.</p>
      : review !== null ? <div className="gbay-confirm"><h3>CONFIRM YOUR BID</h3><p>You’re bidding <strong>{money(review)}</strong> for <strong>{item.name}</strong>. This bid will be registered against your Gzone account.</p><p>Just for fun — no commitment to buy and no payment taken.</p><button className="gbay-primary" disabled={busy || review !== min} onClick={submit}>{busy ? 'Saving your bid…' : `Confirm ${money(review)} bid`}</button>{review !== min && <p role="alert" className="gbay-error">The next bid is now {money(min)}. Go back to use the updated amount.</p>}<button className="gbay-text-link" disabled={busy} onClick={() => setReview(null)}>Back</button></div>
      : <div><p className="gbay-small">Just for fun. No commitment to buy. Each new bid goes up by 20p.</p><button className="gbay-primary" onClick={() => { setError(''); setReview(min); }}>Bid {money(min)} <ArrowRight size={17} /></button></div>}

    {error && <p className="gbay-error" role="alert">{error}</p>}
  </div>;
}
