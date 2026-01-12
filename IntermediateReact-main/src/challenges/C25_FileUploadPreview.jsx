import { useEffect, useState } from "react";

export default function C25_FileUploadPreview() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");

  useEffect(() => {
    if (!file) {
      setPreview("");
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  return (
    <div>
      <input
        type="file"
        accept="image/*"
        onChange={e => setFile(e.target.files && e.target.files[0])}
      />
      {preview && <img src={preview} width={160} alt="Preview" />}
    </div>
  );
}
