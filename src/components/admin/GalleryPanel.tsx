import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  ImagePlus,
  Info,
  Link2,
  Loader2,
  Pencil,
  Trash2,
  X,
} from 'lucide-react';
import { ALL_CATALOG_SERVICES, SERVICE_CATALOG, SERVICE_GROUPS } from '../../data/agencyData';
import { fallbackImageUrl, resolveImageLink } from '../../lib/drive';
import type { GalleryItem } from '../../lib/firebase';
import {
  addGalleryItem,
  deleteGalleryItem,
  describeError,
  subscribeAllGallery,
  updateGalleryItem,
} from '../../lib/admin';
import { SmartImage } from '../SmartImage';

const TITLE_MAX = 80;
const DESC_MAX = 300;

interface Draft {
  category: string;
  driveLink: string;
  title: string;
  description: string;
  visible: boolean;
}
const EMPTY: Draft = { category: '', driveLink: '', title: '', description: '', visible: true };

export function GalleryPanel({ onCount }: { onCount: (n: number) => void }) {
  const [items, setItems] = useState<GalleryItem[] | null>(null);
  const [loadError, setLoadError] = useState('');
  const [draft, setDraft] = useState<Draft>(EMPTY);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');
  const [saved, setSaved] = useState('');
  const [filter, setFilter] = useState('');
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  useEffect(
    () =>
      subscribeAllGallery(
        (list) => {
          setItems(list);
          setLoadError('');
        },
        (err) => setLoadError(describeError(err)),
      ),
    [],
  );

  useEffect(() => {
    if (items) onCount(items.length);
  }, [items, onCount]);

  const resolved = useMemo(() => resolveImageLink(draft.driveLink), [draft.driveLink]);
  const counts = useMemo(() => {
    const map = new Map<string, number>();
    (items ?? []).forEach((i) => map.set(i.category, (map.get(i.category) ?? 0) + 1));
    return map;
  }, [items]);
  const shown = useMemo(
    () => (items ?? []).filter((i) => !filter || i.category === filter),
    [items, filter],
  );

  const set = <K extends keyof Draft>(key: K, value: Draft[K]) => setDraft((d) => ({ ...d, [key]: value }));

  const startEdit = (item: GalleryItem) => {
    setEditingId(item.id);
    setDraft({
      category: item.category,
      driveLink: item.driveLink,
      title: item.title,
      description: item.description,
      visible: item.visible,
    });
    setFormError('');
    setSaved('');
    window.document.getElementById('gallery-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const reset = () => {
    setEditingId(null);
    setDraft(EMPTY);
    setFormError('');
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setFormError('');
    setSaved('');
    if (!draft.category) return setFormError('Choose a category.');
    if (!draft.driveLink.trim()) return setFormError('Paste the Google Drive link of the image.');
    if (!resolved.imageUrl)
      return setFormError('That link is not a Google Drive file link. In Drive: right-click the image → Share → Copy link.');
    if (draft.title.trim().length < 2) return setFormError('Add a title (at least 2 characters).');

    const payload = {
      category: draft.category,
      driveLink: draft.driveLink.trim(),
      driveId: resolved.driveId,
      imageUrl: resolved.imageUrl,
      title: draft.title.trim().slice(0, TITLE_MAX),
      description: draft.description.trim().slice(0, DESC_MAX),
      visible: draft.visible,
    };
    setSaving(true);
    try {
      if (editingId) {
        await updateGalleryItem(editingId, payload);
        setSaved('Changes saved — the website is updated.');
      } else {
        await addGalleryItem(payload);
        setSaved(payload.visible ? 'Added — it is now live on the website.' : 'Added as hidden.');
      }
      reset();
    } catch (err) {
      setFormError(describeError(err));
    } finally {
      setSaving(false);
    }
  };

  const toggleVisible = async (item: GalleryItem) => {
    try {
      await updateGalleryItem(item.id, { visible: !item.visible });
    } catch (err) {
      setLoadError(describeError(err));
    }
  };

  const remove = async (item: GalleryItem) => {
    try {
      await deleteGalleryItem(item.id);
      setConfirmDelete(null);
      if (editingId === item.id) reset();
    } catch (err) {
      setLoadError(describeError(err));
    }
  };

  const field =
    'w-full rounded-xl bg-surface border border-outline px-3.5 py-3 font-body text-body-md text-on-surface placeholder-on-surface-variant/50 focus:outline-none focus:border-luxury-gold focus:ring-2 focus:ring-luxury-gold/25 [color-scheme:dark]';

  return (
    <section className="flex flex-col gap-gutter-lg" aria-label="Gallery">
      <div>
        <h2 className="font-headline text-headline-md text-on-surface">Gallery</h2>
        <p className="font-body text-body-md text-on-surface-variant">
          Add work for any service category. Changes appear on the website instantly, in “Our Creative Work”.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-gutter-lg items-start">
        {/* Form */}
        <form
          id="gallery-form"
          onSubmit={submit}
          className="lg:sticky lg:top-24 scroll-mt-24 rounded-2xl border border-outline bg-surface-container p-gutter-lg flex flex-col gap-4"
          noValidate
        >
          <div className="flex items-center justify-between">
            <h3 className="font-headline text-title-md text-on-surface flex items-center gap-2">
              {editingId ? <Pencil className="w-4 h-4 text-luxury-gold" /> : <ImagePlus className="w-4 h-4 text-luxury-gold" />}
              {editingId ? 'Edit image' : 'Add an image'}
            </h3>
            {editingId && (
              <button type="button" onClick={reset} className="inline-flex items-center gap-1 font-body text-label-sm text-on-surface-variant hover:text-on-surface">
                <X className="w-3.5 h-3.5" /> Cancel
              </button>
            )}
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="font-body text-label-lg text-on-surface">Category</span>
            <select value={draft.category} onChange={(e) => set('category', e.target.value)} className={field}>
              <option value="">Choose a service…</option>
              {SERVICE_GROUPS.map((group) => (
                <optgroup key={group} label={group}>
                  {SERVICE_CATALOG[group].map((name) => (
                    <option key={name} value={name}>{name}</option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-body text-label-lg text-on-surface">Google Drive image link</span>
            <span className="relative">
              <Link2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" aria-hidden="true" />
              <input
                value={draft.driveLink}
                onChange={(e) => set('driveLink', e.target.value)}
                placeholder="https://drive.google.com/file/d/…/view"
                inputMode="url"
                className={`${field} pl-10`}
              />
            </span>
            <span className="flex items-start gap-1.5 font-body text-label-sm text-on-surface-variant">
              <Info className="w-3.5 h-3.5 mt-0.5 shrink-0 text-neon-cyan" aria-hidden="true" />
              In Drive, set Share → General access → “Anyone with the link”, then copy the link.
            </span>
          </label>

          {/* Preview */}
          <div className="aspect-[4/3] rounded-xl overflow-hidden border border-outline bg-surface grid place-items-center">
            {resolved.imageUrl ? (
              <SmartImage
                key={resolved.imageUrl}
                src={resolved.imageUrl}
                fallbackSrc={fallbackImageUrl(resolved.driveId)}
                alt="Preview"
                fallbackTitle="Can't load this image — check the Drive sharing setting"
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="px-6 text-center font-body text-label-sm text-on-surface-variant">
                {draft.driveLink ? 'This doesn’t look like a Google Drive file link.' : 'Paste a link to see a preview'}
              </span>
            )}
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="flex justify-between font-body text-label-lg text-on-surface">
              Title <span className="font-label text-label-sm text-on-surface-variant">{draft.title.length}/{TITLE_MAX}</span>
            </span>
            <input
              value={draft.title}
              maxLength={TITLE_MAX}
              onChange={(e) => set('title', e.target.value)}
              placeholder="e.g. Priya & Arjun — Pre-wedding at Mahabalipuram"
              className={field}
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="flex justify-between font-body text-label-lg text-on-surface">
              Description <span className="font-label text-label-sm text-on-surface-variant">{draft.description.length}/{DESC_MAX}</span>
            </span>
            <textarea
              rows={3}
              value={draft.description}
              maxLength={DESC_MAX}
              onChange={(e) => set('description', e.target.value)}
              placeholder="A short line about the shoot or project"
              className={field}
            />
          </label>

          <label className="flex items-center justify-between gap-3 rounded-xl border border-outline bg-surface px-3.5 py-3 cursor-pointer">
            <span className="font-body text-body-md text-on-surface">Show on website</span>
            <input type="checkbox" checked={draft.visible} onChange={(e) => set('visible', e.target.checked)} className="peer sr-only" />
            <span className="relative w-11 h-6 rounded-full bg-outline peer-checked:bg-success transition-colors after:absolute after:top-0.5 after:left-0.5 after:w-5 after:h-5 after:rounded-full after:bg-white after:transition-transform peer-checked:after:translate-x-5 peer-focus-visible:ring-2 peer-focus-visible:ring-luxury-gold" aria-hidden="true" />
          </label>

          {formError && (
            <p role="alert" className="flex items-start gap-2 rounded-xl border border-red-500/40 bg-red-500/10 px-3.5 py-3 font-body text-label-lg text-red-200">
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
              {formError}
            </p>
          )}
          {saved && (
            <p role="status" className="flex items-start gap-2 rounded-xl border border-success/40 bg-success/10 px-3.5 py-3 font-body text-label-lg text-on-surface">
              <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-success" aria-hidden="true" />
              {saved}
            </p>
          )}

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-luxury-gold px-5 py-3 font-body text-label-lg text-on-accent hover:brightness-105 disabled:opacity-70 transition"
          >
            {saving && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
            {editingId ? 'Save changes' : 'Add to gallery'}
          </button>
        </form>

        {/* Items */}
        <div className="flex flex-col gap-gutter-md min-w-0">
          <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]" role="tablist" aria-label="Filter by category">
            {[{ name: '', label: 'All' }, ...ALL_CATALOG_SERVICES.map((s) => ({ name: s.name, label: s.name }))].map(({ name, label }) => {
              const count = name ? counts.get(name) ?? 0 : items?.length ?? 0;
              const selected = filter === name;
              return (
                <button
                  key={label}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setFilter(name)}
                  className={`shrink-0 inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-body text-label-sm transition-colors ${
                    selected ? 'bg-primary border-electric-blue text-on-primary' : 'border-outline text-on-surface-variant hover:border-neon-cyan'
                  }`}
                >
                  {label}
                  <span className="rounded-full bg-surface/60 px-1.5 tabular-nums">{count}</span>
                </button>
              );
            })}
          </div>

          {loadError && (
            <p role="alert" className="flex items-start gap-2 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 font-body text-body-md text-red-200">
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
              {loadError}
            </p>
          )}

          {!items && !loadError ? (
            <div className="py-section grid place-items-center">
              <Loader2 className="w-7 h-7 animate-spin text-luxury-gold" aria-label="Loading gallery" />
            </div>
          ) : shown.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-outline py-section px-6 text-center font-body text-body-md text-on-surface-variant">
              {items?.length ? 'Nothing in this category yet.' : 'Your gallery is empty. Add the first image with the form.'}
            </div>
          ) : (
            <ul className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-gutter-md">
              {shown.map((item) => (
                <li
                  key={item.id}
                  className={`group rounded-2xl overflow-hidden border bg-surface-container flex flex-col ${
                    editingId === item.id ? 'border-luxury-gold' : 'border-outline'
                  }`}
                >
                  <div className="relative aspect-[4/3] bg-surface">
                    <SmartImage
                      src={item.imageUrl}
                      fallbackSrc={fallbackImageUrl(item.driveId)}
                      alt={item.title}
                      fallbackTitle={item.title}
                      className={`w-full h-full object-cover ${item.visible ? '' : 'opacity-40 grayscale'}`}
                    />
                    {!item.visible && (
                      <span className="absolute top-2 left-2 inline-flex items-center gap-1 rounded-full bg-surface/90 px-2 py-1 font-label text-[11px] text-on-surface-variant">
                        <EyeOff className="w-3 h-3" /> Hidden
                      </span>
                    )}
                  </div>
                  <div className="p-gutter-md flex flex-col gap-1.5 flex-1">
                    <span className="font-label text-[11px] text-luxury-gold">{item.category}</span>
                    <h4 className="font-headline text-title-md text-on-surface line-clamp-1">{item.title}</h4>
                    {item.description && (
                      <p className="font-body text-label-lg text-on-surface-variant line-clamp-2">{item.description}</p>
                    )}
                    <div className="mt-auto pt-2 flex items-center gap-1.5">
                      <button type="button" onClick={() => startEdit(item)} className="inline-flex items-center gap-1 rounded-full border border-outline px-3 py-1.5 font-body text-label-sm text-on-surface hover:border-luxury-gold">
                        <Pencil className="w-3.5 h-3.5" /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleVisible(item)}
                        aria-label={item.visible ? 'Hide from website' : 'Show on website'}
                        title={item.visible ? 'Hide from website' : 'Show on website'}
                        className="w-8 h-8 grid place-items-center rounded-full border border-outline text-on-surface hover:border-neon-cyan"
                      >
                        {item.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                      </button>
                      {confirmDelete === item.id ? (
                        <span className="ml-auto flex items-center gap-1">
                          <button type="button" onClick={() => remove(item)} className="rounded-full bg-red-500 px-3 py-1.5 font-body text-label-sm text-white">
                            Delete
                          </button>
                          <button type="button" onClick={() => setConfirmDelete(null)} aria-label="Cancel delete" className="w-8 h-8 grid place-items-center rounded-full border border-outline text-on-surface">
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDelete(item.id)}
                          aria-label="Delete"
                          className="ml-auto w-8 h-8 grid place-items-center rounded-full border border-outline text-on-surface-variant hover:border-red-400 hover:text-red-300"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
