import { GOOGLE_MAPS_URL, GOOGLE_REVIEW_URL, PHONE_NUMBER } from "@/constants/site";
import { telHref } from "@/lib/contact-links";

export function BusinessLinks() {
  return (
    <div className="business-links">
      <a href={telHref(PHONE_NUMBER)}>
        <span>Call us</span> <bdi dir="ltr">{PHONE_NUMBER}</bdi>
      </a>
      <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer">Google Maps</a>
      <a href={GOOGLE_REVIEW_URL} target="_blank" rel="noopener noreferrer">Leave a Google review</a>
    </div>
  );
}
