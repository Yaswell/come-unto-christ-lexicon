import Select from "react-select";

const options = [
  { value: "es", label: "Español" },
  { value: "en", label: "English" },
  { value: "fr", label: "Français" },
];

export default function LanguageSelector({ lang, setLang }) {
  return (
    <Select
      options={options}
      value={options.find((o) => o.value === lang)}
      onChange={(opt) => setLang(opt.value)}
      styles={{
        control: (base) => ({
          ...base,
          borderRadius: "12px",
          padding: "4px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
          border: "1px solid #e5e7eb",
        }),
      }}
    />
  );
}
