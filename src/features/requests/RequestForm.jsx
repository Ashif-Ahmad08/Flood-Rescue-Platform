"use client";

// The intake form is controlled React state with field-level Zod feedback.
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAppContext } from "../../context/AppContext.jsx";
import { areas } from "../../data/rescueData.js";
import { formatMessage } from "../../i18n/translations.js";
import { useToast } from "../../components/ToastViewport.jsx";
import { validateRequest } from "./validation.js";
import { validateRequestAction } from "./actions.js";

const initialValues = {
  name: "",
  phone: "",
  stateId: "",
  districtId: "",
  settlementType: "city",
  settlementName: "",
  areaId: "",
  people: "1",
  details: "",
  priority: "high",
};

function messageForField(field, copy) {
  const messages = {
    name: copy.validationName,
    phone: copy.validationPhone,
    stateId: copy.validationState,
    districtId: copy.validationDistrict,
    settlementType: copy.validationSettlementType,
    settlementName: copy.validationSettlementName,
    people: copy.validationPeople,
    details: copy.validationDetails,
  };
  return messages[field] ?? copy.validationFix;
}

export default function RequestForm({ states }) {
  const { locale, copy, addRequest } = useAppContext();
  const { showToast } = useToast();
  const router = useRouter();
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [districts, setDistricts] = useState([]);
  const [districtLoading, setDistrictLoading] = useState(false);
  const [locationError, setLocationError] = useState("");

  // Fetch only the selected state's districts instead of shipping every district to the browser.
  useEffect(() => {
    if (!values.stateId) {
      setDistricts([]);
      setDistrictLoading(false);
      setLocationError("");
      return undefined;
    }

    const controller = new AbortController();
    async function loadDistricts() {
      setDistrictLoading(true);
      setLocationError("");
      try {
        const response = await fetch(`/api/locations?stateId=${encodeURIComponent(values.stateId)}`, {
          signal: controller.signal,
        });
        const payload = await response.json();
        if (!response.ok) throw new Error(payload.error || `Location lookup failed (${response.status}).`);
        if (!Array.isArray(payload.districts)) throw new Error("District response has an invalid shape.");
        setDistricts(payload.districts);
      } catch (error) {
        if (error.name === "AbortError") return;
        console.error("Could not load districts:", error);
        setLocationError(copy.locationLoadError);
        setDistricts([]);
      } finally {
        if (!controller.signal.aborted) setDistrictLoading(false);
      }
    }

    loadDistricts();
    return () => controller.abort();
  }, [values.stateId, copy.locationLoadError]);

  // Every input updates its own value; validation runs once on submit.
  function updateField(event) {
    const { name, value } = event.target;
    setValues((current) => ({
      ...current,
      [name]: value,
      ...(name === "stateId" ? { districtId: "", areaId: "" } : {}),
      ...(name === "districtId" ? { areaId: "" } : {}),
    }));
    setErrors((current) => ({
      ...current,
      [name]: undefined,
      ...(name === "stateId" ? { districtId: undefined } : {}),
    }));
    if (name === "stateId") {
      setLocationError("");
      setDistricts([]);
      setDistrictLoading(Boolean(value));
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const requestValues = { ...values, areaId: values.areaId || undefined };
    const result = validateRequest(requestValues);
    if (Object.keys(result.errors).length > 0) {
      setErrors(result.errors);
      showToast(copy.validationFix);
      return;
    }

    // Revalidate on the server before applying the demo's client-side mutation.
    let serverResult;
    try {
      serverResult = await validateRequestAction(requestValues);
    } catch (error) {
      console.error("Server-side request validation failed:", error);
      showToast(copy.requestActionError);
      return;
    }
    if (!serverResult.success) {
      setErrors(serverResult.errors);
      showToast(copy.validationFix);
      return;
    }

    const request = addRequest({
      ...serverResult.data,
      detailEn: serverResult.data.details,
      detailHi: serverResult.data.details,
    });
    const requestLocation = `${request.settlementName}, ${request.districtName}, ${request.stateName}`;
    showToast(formatMessage(copy.requestAdded, { id: request.id, area: requestLocation }));
    router.push("/requests");
  }

  const selectedDistrict = districts.find((district) => district.id === values.districtId);
  const showTrainingArea = values.stateId === "uttar-pradesh" && selectedDistrict?.name === "Lucknow";

  return (
    <section className="form-page">
      <div className="page-heading">
        <div>
          <div className="eyebrow"><span className="eyebrow-line" />{copy.formEyebrow}</div>
          <h1>{copy.formTitle}</h1>
          <p className="heading-copy">{copy.formCopy}</p>
        </div>
        <Link className="secondary-button" href="/requests">{copy.cancel}</Link>
      </div>

      <form className="panel request-form" onSubmit={handleSubmit} noValidate>
        <div className="form-row">
          <label className="form-field">
            {copy.contactName}
            <input
              autoComplete="name"
              name="name"
              value={values.name}
              onChange={updateField}
              maxLength={60}
              required
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "error-name" : undefined}
            />
            {errors.name && <span className="field-error" id="error-name">{messageForField("name", copy)}</span>}
          </label>
          <label className="form-field">
            {copy.phone}
            <input
              autoComplete="tel"
              name="phone"
              type="tel"
              value={values.phone}
              onChange={updateField}
              maxLength={20}
              placeholder="+91 98765 43210"
              required
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "error-phone" : undefined}
            />
            {errors.phone && <span className="field-error" id="error-phone">{messageForField("phone", copy)}</span>}
          </label>
        </div>
        <div className="form-row">
          <label className="form-field">
            {copy.state}
            <select
              name="stateId"
              value={values.stateId}
              onChange={updateField}
              required
              aria-invalid={Boolean(errors.stateId)}
              aria-describedby={errors.stateId ? "error-state" : undefined}
            >
              <option value="">{copy.chooseState}</option>
              {states.map((state) => <option key={state.id} value={state.id}>{state.name}</option>)}
            </select>
            {errors.stateId && <span className="field-error" id="error-state">{messageForField("stateId", copy)}</span>}
          </label>
          <label className="form-field">
            {copy.district}
            <select
              name="districtId"
              value={values.districtId}
              onChange={updateField}
              required
              disabled={!values.stateId || districtLoading || Boolean(locationError)}
              aria-invalid={Boolean(errors.districtId)}
              aria-describedby={errors.districtId ? "error-district" : undefined}
            >
              <option value="">
                {districtLoading ? copy.loadingDistricts : values.stateId ? copy.chooseDistrict : copy.selectStateFirst}
              </option>
              {districts.map((district) => <option key={district.id} value={district.id}>{district.name}</option>)}
            </select>
            {errors.districtId && <span className="field-error" id="error-district">{messageForField("districtId", copy)}</span>}
          </label>
        </div>
        {locationError && <p className="field-error" role="alert">{locationError}</p>}
        <div className="form-row">
          <label className="form-field">
            {copy.settlementType}
            <select name="settlementType" value={values.settlementType} onChange={updateField} required>
              <option value="city">{copy.cityOrTown}</option>
              <option value="town">{copy.town}</option>
              <option value="village">{copy.village}</option>
            </select>
          </label>
          <label className="form-field">
            {copy.settlementName}
            <input
              name="settlementName"
              value={values.settlementName}
              onChange={updateField}
              maxLength={100}
              required
              aria-invalid={Boolean(errors.settlementName)}
              aria-describedby={errors.settlementName ? "error-settlement" : undefined}
            />
            {errors.settlementName && <span className="field-error" id="error-settlement">{messageForField("settlementName", copy)}</span>}
          </label>
        </div>
        {showTrainingArea && (
          <label className="form-field">
            {copy.trainingArea}
            <select name="areaId" value={values.areaId} onChange={updateField}>
              <option value="">{copy.noTrainingArea}</option>
              {areas.map((area) => <option key={area.id} value={area.id}>{area.name[locale]}</option>)}
            </select>
          </label>
        )}
        <div className="form-row">
          <label className="form-field">
            {copy.people}
            <input
              name="people"
              type="number"
              min="1"
              max="99"
              value={values.people}
              onChange={updateField}
              required
              aria-invalid={Boolean(errors.people)}
              aria-describedby={errors.people ? "error-people" : undefined}
            />
            {errors.people && <span className="field-error" id="error-people">{messageForField("people", copy)}</span>}
          </label>
        </div>
        <label className="form-field">
          {copy.emergencyDetails}
          <textarea
            name="details"
            value={values.details}
            onChange={updateField}
            maxLength={240}
            rows={4}
            placeholder={copy.detailsPlaceholder}
            required
            aria-invalid={Boolean(errors.details)}
            aria-describedby={errors.details ? "error-details" : undefined}
          />
          {errors.details && <span className="field-error" id="error-details">{messageForField("details", copy)}</span>}
        </label>
        <label className="form-field">
          {copy.priority}
          <select name="priority" value={values.priority} onChange={updateField}>
            <option value="critical">{copy.critical}</option>
            <option value="high">{copy.high}</option>
            <option value="medium">{copy.medium}</option>
          </select>
        </label>
        <div className="demo-note"><span aria-hidden="true">ⓘ</span>{copy.demoPrivacy}</div>
        <p className="emergency-note"><strong>{copy.emergencyNumber}</strong> · {copy.emergencyDisclaimer}</p>
        <div className="dialog-actions">
          <Link className="secondary-button" href="/requests">{copy.cancel}</Link>
          <button className="primary-button" type="submit">{copy.submitRequest} <span aria-hidden="true">→</span></button>
        </div>
      </form>
    </section>
  );
}
