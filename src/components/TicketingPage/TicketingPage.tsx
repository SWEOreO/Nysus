"use client";
import { splash } from "@/assets/images";
import { useTeam } from "@/context/providers/TeamProvider";
import { useEventStore } from "@/context/store/ticketStore";
import {
  Box,
  Button,
  colors,
  devices,
  Flex,
  fonts,
  fontSizes,
  fontWeights,
  Main,
  NewAppContainer,
  transitionCss,
} from "@/styles";
import { H1, P } from "@/styles/text";
import dayjs from "dayjs";
import { Loader2, Upload, X } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";
import { toast } from "react-toastify";
import styled from "styled-components";
import { DarkInput as Input, InputLabel } from "../Input";
import { DatePicker } from "../ui/date-picker";

export const FormContainer = styled(Box)`
  margin: 0;
  padding: 2rem;
  color: ${colors.white};
  flex: 1;

  @media ${devices.tablet} {
    padding: 4rem;
  }
`;

export const SuccessContainer = styled(Flex)`
  text-align: center;
  padding: 2rem;
  background-color: ${colors.appBlack};
  border-radius: 8px;
  width: 100%;
  height: 100vh;
  align-items: center;
  justify-content: center;
  flex-direction: column;
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const Select = styled.select`
  padding: 0.75rem;
  border: 2px solid ${colors.transWhite};
  border-radius: 8px;
  font-size: 1rem;
  width: 100%;
  outline: inherit;
  color: ${colors.white};
  ${transitionCss}
  &:focus {
    border-color: ${colors.blue};
  }
`;

export const CheckboxGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const CheckboxLabel = styled.label`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
`;

export const ErrorText = styled.span`
  color: ${colors.red};
  font-size: 0.875rem;
  font-family: ${fonts.normal};
`;

export const StyledTextArea = styled.textarea`
  color: ${colors.white};

  padding: 0.75rem;
  border: 2px solid ${colors.transWhite};
  border-radius: 8px;
  font-size: 1rem;
  width: 100%;
  min-height: 80px;
  resize: vertical;
  font-family: inherit;
  outline: inherit;
  ${transitionCss}

  &:focus {
    border-color: ${colors.blue};
  }

  &::placeholder {
    color: ${colors.transWhite};
  }
`;

export const LineupInput = styled(Input)`
  margin-bottom: 0.5rem;
`;

export const ImagePreview = styled.div`
  position: relative;
  width: 200px;
  height: 200px;
  margin-bottom: 1rem;
  cursor: pointer;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 8px;
    transition: opacity 0.3s;
  }

  &:hover {
    img {
      opacity: 0.7;
    }

    .overlay-text {
      opacity: 1;
    }
  }

  .overlay-text {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    color: ${colors.white};
    font-size: ${fontSizes.small};
    text-align: center;
    opacity: 0;
    transition: opacity 0.3s;
    pointer-events: none;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.6);
  }

  button {
    position: absolute;
    top: 0.5rem;
    right: 0.5rem;
    background: ${colors.red};
    border: none;
    border-radius: 50%;
    padding: 0.25rem;
    cursor: pointer;

    &:hover {
      background: ${colors.darken};
    }
  }
`;

// Add interface for lineup item
interface LineupItem {
  title: string;
  instagram?: string;
  link?: string;
  image?: string;
}

const SUPPORTED_CURRENCIES = [
  { code: "USD", symbol: "USD", label: "USD" },
  { code: "EUR", symbol: "EUR", label: "EUR" },
  { code: "GBP", symbol: "GBP", label: "GBP" },
  { code: "AUD", symbol: "AUD", label: "AUD" },
  { code: "CAD", symbol: "CAD", label: "CAD" },
  { code: "JPY", symbol: "JPY", label: "JPY" },
  { code: "KRW", symbol: "KRW", label: "KRW" },
  { code: "HKD", symbol: "HKD", label: "HKD" },
  { code: "CNY", symbol: "CNY", label: "CNY" },
] as const;

const CURRENCY_CONFIG = {
  USD: { decimal: true, symbol: "$" },
  EUR: { decimal: true, symbol: "€" },
  GBP: { decimal: true, symbol: "£" },
  AUD: { decimal: true, symbol: "AU$" },
  CAD: { decimal: true, symbol: "CA$" },
  JPY: { decimal: false, symbol: "¥" },
  KRW: { decimal: false, symbol: "₩" },
  HKD: { decimal: false, symbol: "HK$" },
  CNY: { decimal: false, symbol: "CN¥" },
} as const;

const Ticketing: React.FC = () => {
  const [isLoading, setIsLoading] = React.useState(true);
  const { selectedTeam } = useTeam();
  const [imageUploading, setImageUploading] = React.useState(false);
  const router = useRouter();

  const {
    formData,
    isSubmitting,
    errors,
    events,
    selectedEvent,
    setField,
    submitEvent,
    fetchEvents,
    selectEvent,
    updateEvent,
    deleteEvent,
  } = useEventStore();

  React.useEffect(() => {
    const loadEvents = async () => {
      if (!selectedTeam?.id) return;
      setIsLoading(true);
      await fetchEvents(selectedTeam.id);
      setIsLoading(false);
    };
    loadEvents();
  }, [fetchEvents, selectedTeam?.id]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    try {
      // Format the date properly
      const formattedDate = formData.date
        ? dayjs(formData.date).format("YYYY-MM-DD")
        : null;

      const formattedEndDate = formData.end_date
        ? dayjs(formData.end_date).format("YYYY-MM-DD")
        : null;

      // Update the form data with formatted dates
      setField("date", formattedDate);
      setField("end_date", formattedEndDate);

      if (!formData.date) {
        toast.error("Please provide an event date");
        return;
      }

      // Call submitEvent with the team ID
      await submitEvent(selectedTeam?.id || "");

      // Refresh the events list after successful creation
      await fetchEvents(selectedTeam?.id || "");

      toast.success("Event created successfully!");
    } catch (error) {
      console.error("Error creating event:", error);
      toast.error("Failed to create event.");
    }
  };

  const handleNewEvent = () => {
    selectEvent(null);
    setField("title", "");
    setField("artist_name", "");
    setField("venue", "");
    setField("venue_location", "");
    setField("date", "");
    setField("time", "");
    setField("description", "");
    setField("ticket_price", "");
    setField("quantity_available", "");
    setField("artist_instagram", "");
    setField("artist_spotify", "");
    setField("artist_soundcloud", "");
    setField("artist_youtube", "");
    setField("age_warning", "");
    setField("ticket_sale_notes", "");
    setField("url_slug", "");
    setField("is_visible", false);
    setField("line_up", []);
  };

  const [newLineupItem, setNewLineupItem] = React.useState("");
  const [newLineupInstagram, setNewLineupInstagram] = React.useState("");
  const [newLineupLink, setNewLineupLink] = React.useState("");

  const handleAddLineupItem = () => {
    if (newLineupItem.trim()) {
      const currentLineup = formData.line_up || [];
      const newItem: LineupItem = {
        title: newLineupItem.trim(),
        instagram: newLineupInstagram.trim() || undefined,
        link: newLineupLink.trim() || undefined,
      };
      setField("line_up", [...currentLineup, newItem]);
      setNewLineupItem("");
      setNewLineupInstagram("");
      setNewLineupLink("");
    }
  };

  const handleRemoveLineupItem = (index: number) => {
    const currentLineup = formData.line_up || [];
    setField(
      "line_up",
      currentLineup.filter((_, i) => i !== index),
    );
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setImageUploading(true);
      const uploadFormData = new FormData();
      uploadFormData.append("file", file);

      if (formData.image_url) {
        const path = formData.image_url.split("/").slice(-2).join("/");
        await fetch("/api/events/images", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ path }),
        });
      }

      const response = await fetch("/api/events/images", {
        method: "POST",
        body: uploadFormData,
      });

      if (!response.ok) throw new Error("Upload failed");

      const { url } = await response.json();
      setField("image_url", url);
      toast.success("Image uploaded successfully!");

      if (selectedEvent?.id) {
        await updateEvent(selectedEvent.id);
      }
    } catch (error) {
      toast.error("Failed to upload image");
      console.error("Error uploading image:", error);
    } finally {
      setImageUploading(false);
    }
  };

  const handleImageDelete = async () => {
    if (!formData.image_url) return;

    try {
      const path = formData.image_url.split("/").slice(-2).join("/");
      const response = await fetch("/api/events/images", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path }),
      });

      if (!response.ok) throw new Error("Delete failed");

      setField("image_url", null);
      toast.success("Image deleted successfully!");
    } catch (error) {
      toast.error("Failed to delete image");
      console.error("Error deleting image:", error);
    }
  };

  const handleDeleteEvent = async () => {
    if (!selectedEvent?.id) return;

    if (
      window.confirm(
        "Are you sure you want to delete this event? This action cannot be undone.",
      )
    ) {
      try {
        await deleteEvent(selectedEvent.id);
        toast.success("Event deleted successfully");
        await fetchEvents(selectedTeam?.id || "");
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : "Failed to delete event",
        );
      }
    }
  };

  const LoaderContainer = styled(Box)`
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: calc(100vh - 100px); // Adjust based on your layout
  `;

  // if (isTeamLoading) {
  //   return (
  //     <NewAppContainer>
  //       <Main>
  //         <LoaderContainer>
  //           <Loader2 size={24} className="animate-spin" />
  //         </LoaderContainer>
  //       </Main>
  //     </NewAppContainer>
  //   );
  // }

  if (!selectedTeam) {
    return (
      <NewAppContainer>
        <Main>
          <Box
            style={{
              textAlign: "center",
              maxWidth: "400px",
              margin: "auto",
              marginTop: "100px",
            }}
          >
            <H1>Select or Create a Team</H1>
            <P style={{ margin: "20px 0" }}>
              You need to be part of a team to create and manage events.
            </P>
            <Button
              onClick={() => router.push("/app/team")}
              style={{ width: "200px" }}
            >
              Go to Teams
            </Button>
          </Box>
        </Main>
      </NewAppContainer>
    );
  }

  return (
    <NewAppContainer>
      {/* Events List Section */}
      <Box style={{ flex: 1, background: "black", minHeight: 320 }}>
        {/* TODO: Add event image background */}
        <Image
          src={splash}
          alt="Waitlist"
          fill
          objectFit="cover"
          objectPosition="center"
        />
      </Box>
      <Box style={{ padding: "2rem", background: "black" }}>
        <H1 style={{ color: colors.white, marginBottom: "2rem" }}>Events</H1>
        <Button onClick={handleNewEvent} style={{ marginBottom: "1rem" }}>
          Create New Event
        </Button>
        <Flex style={{ gap: "1rem", flexWrap: "wrap" }}>
          {isLoading ? (
            <Flex
              style={{
                width: "100%",
                justifyContent: "center",
                padding: "2rem",
              }}
            >
              <Loader2
                size={24}
                color={colors.white}
                style={{ animation: "spin 1s linear infinite" }}
              />
            </Flex>
          ) : (
            events.map((event) => (
              <Box
                key={event.id}
                style={{
                  padding: "1rem",
                  background: colors.darkGrey700,
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
                onClick={() => selectEvent(event)}
              >
                <P style={{ color: colors.white }}>{event.title}</P>
                <P style={{ color: colors.darkGrey700 }}>{event.date}</P>
              </Box>
            ))
          )}
        </Flex>
      </Box>

      {/* Form Section */}
      <FormContainer>
        <H1 style={{ fontWeight: fontWeights.medium, color: colors.white }}>
          {selectedEvent ? "Edit Event" : "Create Event"}
        </H1>
        <Form onSubmit={handleSubmit}>
          <FormGroup>
            <FormGroup>
              <InputLabel htmlFor="event_type">Event Type*</InputLabel>
              <Select value="music" required>
                <option value="music">Music</option>
              </Select>
              <span
                style={{
                  fontSize: fontSizes.small,
                  color: colors.darkGrey700,
                  marginTop: "0.25rem",
                }}
              >
                Note: Only music events are allowed at this time
              </span>
            </FormGroup>
            <InputLabel htmlFor="title">Event Title*</InputLabel>
            <Input
              type="text"
              value={formData.title}
              onChange={(e) => setField("title", e.target.value)}
              placeholder="Event Title"
              required
              error={errors.title}
            />
          </FormGroup>

          <FormGroup>
            <InputLabel htmlFor="artist_name">Artist Name*</InputLabel>
            <Input
              type="text"
              value={formData.artist_name}
              onChange={(e) => setField("artist_name", e.target.value)}
              placeholder="Artist Name"
              required
              error={errors.artist_name}
            />
          </FormGroup>

          <FormGroup>
            <InputLabel htmlFor="venue">Venue*</InputLabel>
            <Input
              id="venue"
              name="venue"
              value={formData.venue}
              onChange={(e) => setField("venue", e.target.value)}
              required
            />
          </FormGroup>

          <FormGroup>
            <InputLabel htmlFor="venue_location">Venue Location*</InputLabel>
            <Input
              id="venue_location"
              name="venue_location"
              value={formData.venue_location || ""}
              onChange={(e) => setField("venue_location", e.target.value)}
              placeholder="Venue Location"
              required
              error={errors.venue_location}
            />
          </FormGroup>

          <FormGroup>
            <InputLabel htmlFor="date">Event Date*</InputLabel>
            <DatePicker
              buttonStyle={{
                width: "100%",
                padding: "0.75rem",
                borderRadius: "8px",
                border: `2px solid ${colors.transWhite}`,
                backgroundColor: "transparent",
                color: colors.white,
                background: "transparent",
              }}
              date={formData.date ? dayjs(formData.date).toDate() : undefined}
              setDate={(date) =>
                setField("date", date ? dayjs(date).format("YYYY-MM-DD") : "")
              }
              placeholder="Select date"
              disabled={isSubmitting}
            />
            {errors.date && <ErrorText>{errors.date}</ErrorText>}
          </FormGroup>

          <FormGroup>
            <InputLabel htmlFor="time">Event Time*</InputLabel>
            <Select
              value={formData.time}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                setField("time", e.target.value)
              }
              required
            >
              <option value="">Select a time</option>
              <option value="00:00">12:00 AM</option>
              <option value="00:30">12:30 AM</option>
              <option value="01:00">1:00 AM</option>
              <option value="01:30">1:30 AM</option>
              <option value="02:00">2:00 AM</option>
              <option value="02:30">2:30 AM</option>
              <option value="03:00">3:00 AM</option>
              <option value="03:30">3:30 AM</option>
              <option value="04:00">4:00 AM</option>
              <option value="04:30">4:30 AM</option>
              <option value="05:00">5:00 AM</option>
              <option value="05:30">5:30 AM</option>
              <option value="06:00">6:00 AM</option>
              <option value="06:30">6:30 AM</option>
              <option value="07:00">7:00 AM</option>
              <option value="07:30">7:30 AM</option>
              <option value="08:00">8:00 AM</option>
              <option value="08:30">8:30 AM</option>
              <option value="09:00">9:00 AM</option>
              <option value="09:30">9:30 AM</option>
              <option value="10:00">10:00 AM</option>
              <option value="10:30">10:30 AM</option>
              <option value="11:00">11:00 AM</option>
              <option value="11:30">11:30 AM</option>
              <option value="12:00">12:00 PM</option>
              <option value="12:30">12:30 PM</option>
              <option value="13:00">1:00 PM</option>
              <option value="13:30">1:30 PM</option>
              <option value="14:00">2:00 PM</option>
              <option value="14:30">2:30 PM</option>
              <option value="15:00">3:00 PM</option>
              <option value="15:30">3:30 PM</option>
              <option value="16:00">4:00 PM</option>
              <option value="16:30">4:30 PM</option>
              <option value="17:00">5:00 PM</option>
              <option value="17:30">5:30 PM</option>
              <option value="18:00">6:00 PM</option>
              <option value="18:30">6:30 PM</option>
              <option value="19:00">7:00 PM</option>
              <option value="19:30">7:30 PM</option>
              <option value="20:00">8:00 PM</option>
              <option value="20:30">8:30 PM</option>
              <option value="21:00">9:00 PM</option>
              <option value="21:30">9:30 PM</option>
              <option value="22:00">10:00 PM</option>
              <option value="22:30">10:30 PM</option>
              <option value="23:00">11:00 PM</option>
              <option value="23:30">11:30 PM</option>
            </Select>
            {errors.time && <ErrorText>{errors.time}</ErrorText>}
          </FormGroup>

          <FormGroup>
            <InputLabel htmlFor="description">Event Description*</InputLabel>
            <StyledTextArea
              value={formData.description}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                setField("description", e.target.value)
              }
              placeholder="Event Description"
              required
            />
          </FormGroup>

          <FormGroup>
            <InputLabel htmlFor="ticket_price">
              Ticket Currency & Price*
            </InputLabel>
            <Flex style={{ gap: "1rem" }}>
              <Select
                value={formData.currency}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                  setField("currency", e.target.value)
                }
                style={{ flex: "0 0 100px" }}
                required
              >
                {SUPPORTED_CURRENCIES.map((currency) => (
                  <option key={currency.code} value={currency.code}>
                    {currency.label}
                  </option>
                ))}
              </Select>
              <Input
                type="number"
                value={formData.ticket_price}
                onChange={(e) => {
                  const value = e.target.value;
                  const currency = formData.currency || "USD";
                  const config =
                    CURRENCY_CONFIG[currency as keyof typeof CURRENCY_CONFIG];

                  // For decimal currencies, allow decimals. For others, round to whole numbers
                  const formattedValue = config?.decimal
                    ? value
                    : Math.round(parseFloat(value)).toString();

                  setField("ticket_price", formattedValue);
                }}
                step={
                  CURRENCY_CONFIG[
                    formData.currency as keyof typeof CURRENCY_CONFIG
                  ]?.decimal
                    ? "0.01"
                    : "1"
                }
                placeholder={`${
                  CURRENCY_CONFIG[
                    formData.currency as keyof typeof CURRENCY_CONFIG
                  ]?.symbol || ""
                }0${
                  CURRENCY_CONFIG[
                    formData.currency as keyof typeof CURRENCY_CONFIG
                  ]?.decimal
                    ? ".00"
                    : ""
                }`}
                required
                error={errors.ticket_price}
              />
            </Flex>
            <span
              style={{
                fontSize: fontSizes.small,
                color: colors.darkGrey700,
                marginTop: "0.25rem",
              }}
            >
              {CURRENCY_CONFIG[
                formData.currency as keyof typeof CURRENCY_CONFIG
              ]?.decimal
                ? "Enter price with decimal points (e.g., 10.00)"
                : "Enter whole numbers only"}
            </span>
          </FormGroup>

          <FormGroup>
            <InputLabel htmlFor="quantity_available">
              Available Tickets*
            </InputLabel>
            <Input
              type="number"
              value={formData.quantity_available}
              onChange={(e) =>
                setField("quantity_available", parseInt(e.target.value))
              }
              placeholder="0"
              required
              error={errors.quantity_available}
            />
          </FormGroup>

          <FormGroup>
            <InputLabel>Artist Instagram</InputLabel>
            <Input
              type="text"
              value={formData.artist_instagram}
              onChange={(e) => setField("artist_instagram", e.target.value)}
              placeholder="Artist Instagram handle"
            />
          </FormGroup>

          <FormGroup>
            <InputLabel>Artist Spotify</InputLabel>
            <Input
              type="text"
              value={formData.artist_spotify}
              onChange={(e) => setField("artist_spotify", e.target.value)}
              placeholder="Artist Spotify link"
            />
          </FormGroup>

          <FormGroup>
            <InputLabel>Artist Soundcloud</InputLabel>
            <Input
              type="text"
              value={formData.artist_soundcloud}
              onChange={(e) => setField("artist_soundcloud", e.target.value)}
              placeholder="Artist Soundcloud link"
            />
          </FormGroup>

          <FormGroup>
            <InputLabel>Artist YouTube</InputLabel>
            <Input
              type="text"
              value={formData.artist_youtube}
              onChange={(e) => setField("artist_youtube", e.target.value)}
              placeholder="Artist YouTube link"
            />
          </FormGroup>

          <FormGroup>
            <InputLabel>Age Warning</InputLabel>
            <Input
              type="text"
              value={formData.age_warning}
              onChange={(e) => setField("age_warning", e.target.value)}
              placeholder="Age restriction warning"
            />
          </FormGroup>

          <FormGroup>
            <InputLabel htmlFor="ticket_sale_notes">
              Ticket Sale Notes
            </InputLabel>
            <StyledTextArea
              value={formData.ticket_sale_notes}
              onChange={(e) => setField("ticket_sale_notes", e.target.value)}
              placeholder="Additional notes about ticket sales"
            />
          </FormGroup>

          <FormGroup>
            <InputLabel htmlFor="url_slug">URL Slug</InputLabel>
            <Input
              type="text"
              value={formData.url_slug || ""}
              onChange={(e) => setField("url_slug", e.target.value)}
              placeholder="custom-url-slug"
            />
            <span
              style={{
                fontSize: fontSizes.small,
                color: colors.darkGrey700,
                marginTop: "0.25rem",
              }}
            >
              Custom URL path for this event (optional)
            </span>
          </FormGroup>

          <FormGroup>
            <InputLabel>Event Visibility</InputLabel>
            <CheckboxLabel>
              <input
                type="checkbox"
                checked={formData.is_visible}
                onChange={(e) => setField("is_visible", e.target.checked)}
              />
              Visible
            </CheckboxLabel>
          </FormGroup>

          <FormGroup>
            <InputLabel>Line Up</InputLabel>
            <FormGroup>
              <Input
                type="text"
                value={newLineupItem}
                onChange={(e) => setNewLineupItem(e.target.value)}
                placeholder="Artist Name"
              />
              <Input
                type="text"
                value={newLineupInstagram}
                onChange={(e) => setNewLineupInstagram(e.target.value)}
                placeholder="Instagram Handle (optional)"
              />
              <Input
                type="text"
                value={newLineupLink}
                onChange={(e) => setNewLineupLink(e.target.value)}
                placeholder="Artist Link (optional)"
              />
              <Button
                onClick={handleAddLineupItem}
                style={{ whiteSpace: "nowrap" }}
              >
                Add Artist
              </Button>
            </FormGroup>

            {formData.line_up?.map((item: LineupItem, index) => (
              <Flex
                key={index}
                style={{
                  gap: "0.5rem",
                  alignItems: "center",
                  marginBottom: "0.5rem",
                }}
              >
                <Box style={{ flex: 1 }}>
                  <P style={{ color: colors.white }}>{item.title}</P>
                  {item.instagram && (
                    <P
                      style={{
                        color: colors.darkGrey700,
                        fontSize: "0.875rem",
                      }}
                    >
                      Instagram: {item.instagram}
                    </P>
                  )}
                  {item.link && (
                    <P
                      style={{
                        color: colors.darkGrey700,
                        fontSize: "0.875rem",
                      }}
                    >
                      Link: {item.link}
                    </P>
                  )}
                </Box>
                <Button
                  onClick={() => handleRemoveLineupItem(index)}
                  style={{ padding: "0.25rem 0.5rem" }}
                >
                  Remove
                </Button>
              </Flex>
            ))}
          </FormGroup>

          <FormGroup>
            <InputLabel>Event Image</InputLabel>
            <ImagePreview
              onClick={() => document.getElementById("imageInput")?.click()}
            >
              {formData.image_url ? (
                <>
                  <Image
                    src={formData.image_url}
                    alt="Event"
                    fill
                    style={{ objectFit: "cover" }}
                  />
                  <div className="overlay-text">Click to replace image</div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleImageDelete();
                    }}
                  >
                    <X size={16} color="white" />
                  </button>
                </>
              ) : (
                <Button
                  type="button"
                  disabled={imageUploading}
                  style={{
                    display: "flex",
                    gap: "0.5rem",
                    alignItems: "center",
                  }}
                >
                  <Upload size={16} />
                  {imageUploading ? "Uploading..." : "Upload Image"}
                </Button>
              )}
            </ImagePreview>
            <input
              id="imageInput"
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              style={{ display: "none" }}
            />
          </FormGroup>

          <Flex style={{ gap: "1rem" }}>
            <Button
              type="submit"
              disabled={isSubmitting}
              style={{ fontSize: fontSizes.medium, flex: 1 }}
            >
              {isSubmitting
                ? selectedEvent
                  ? "Updating Event..."
                  : "Creating Event..."
                : selectedEvent
                  ? "Update Event"
                  : "Create Event"}
            </Button>

            {selectedEvent && (
              <Button
                type="button"
                onClick={handleDeleteEvent}
                style={{
                  backgroundColor: colors.red,
                  fontSize: fontSizes.medium,
                }}
              >
                Delete Event
              </Button>
            )}
          </Flex>
        </Form>
      </FormContainer>
    </NewAppContainer>
  );
};

export default Ticketing;
