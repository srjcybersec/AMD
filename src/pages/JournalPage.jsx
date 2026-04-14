import { useCallback, useEffect, useState } from "react";
import {
  getDownloadURL,
  listAll,
  ref,
  uploadBytes,
} from "firebase/storage";
import { GlassCard } from "../components/common/GlassCard.jsx";
import { PageHeader } from "../components/common/PageHeader.jsx";
import { useAuth } from "../hooks/useAuth.js";
import { storage } from "../services/firebase.js";

export default function JournalPage() {
  const { user } = useAuth();
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadImages = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const baseRef = ref(storage, `users/${user.uid}/journal`);
      const list = await listAll(baseRef);
      const urls = await Promise.all(list.items.map((item) => getDownloadURL(item)));
      setImages(urls);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    loadImages();
  }, [loadImages]);

  const onUpload = async (event) => {
    if (!user) return;
    const file = event.target.files?.[0];
    if (!file) return;

    const fileRef = ref(storage, `users/${user.uid}/journal/${Date.now()}-${file.name}`);
    await uploadBytes(fileRef, file);
    await loadImages();
  };

  return (
    <div>
      <PageHeader title="Journal" subtitle="Store progress shots securely in Firebase Storage." />
      <GlassCard title="Upload">
        <input
          type="file"
          accept="image/*"
          onChange={onUpload}
          className="rounded-lg border border-[#A8FF3E]/25 p-2 text-sm"
        />
      </GlassCard>

      <GlassCard title="Image Grid" className="mt-4">
        {loading && <p className="text-sm text-[#F5EDD6]/70">Loading images...</p>}
        {!loading && (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {images.map((url) => (
              <img
                key={url}
                src={url}
                alt="Journal entry"
                className="aspect-square w-full rounded-lg object-cover"
              />
            ))}
          </div>
        )}
        {!loading && images.length === 0 && (
          <p className="text-sm text-[#F5EDD6]/70">No journal images yet.</p>
        )}
      </GlassCard>
    </div>
  );
}
