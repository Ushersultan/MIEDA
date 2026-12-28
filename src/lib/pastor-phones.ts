/** Separate multiple published contact numbers so tel: links never concatenate them. */
export function pastorPhones(value?: string): { label: string; href: string }[] {
  return (value ?? "").replace(/\s+(?=(?:\+\d|00\d{8,}))/g, " / ")
    .split(/\s*[/;,]\s*/).map(label => {
      const phone = label.replace(/[^+\d]/g, "").replace(/^00/, "+");
      return { label: label.trim(), href: `tel:${phone}` };
    }).filter(({ href }) => /^tel:\+?\d{7,15}$/.test(href));
}
