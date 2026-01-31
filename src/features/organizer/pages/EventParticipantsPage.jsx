// src/features/organizer/pages/EventParticipantsPage.jsx
import { Card, Descriptions, Button, Input, Spin } from "antd";
import { DownloadOutlined, SearchOutlined, ArrowLeftOutlined } from "@ant-design/icons";
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import PageHeader from "../../../components/shared/PageHeader";
import ParticipantListTable from "../components/ParticipantListTable";
import eventService from "../../../api/services/event.service";
import dayjs from "dayjs";

const EventParticipantsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch event details
  const { data: event, isLoading: loadingEvent } = useQuery({
    queryKey: ["event", id],
    queryFn: () => eventService.getEventById(id),
  });

  // Fetch participants
  const { data: participantsData, isLoading: loadingParticipants } = useQuery({
    queryKey: ["event-participants", id],
    queryFn: () => eventService.getEventParticipants(id),
  });

  // Extract participants from response (response has { eventId, eventName, totalParticipants, participants })
  const participantsResponse = participantsData?.data || participantsData || {};
  const participants = participantsResponse?.participants || [];

  // Filter by search term
  const filteredParticipants = Array.isArray(participants)
    ? participants.filter((p) =>
        (p.fullName || p.name || "").toLowerCase().includes(searchTerm.toLowerCase())
      )
    : [];

  // Count confirmed participants and calculate actual revenue from amountPaid
  const confirmedParticipants = Array.isArray(participants)
    ? participants.filter(
        (p) => p.bookingStatus === "CONFIRMED" && p.paymentStatus === "PAID"
      )
    : [];

  // Calculate actual revenue from confirmed bookings' amountPaid values
  const confirmedRevenue = confirmedParticipants.reduce(
    (sum, p) => sum + Number(p.amountPaid || 0),
    0
  );

  const handleExport = () => {
    // Export functionality - convert to CSV
    const headers = [
      "S.No",
      "Booking Reference",
      "Participant Name",
      "Date of Birth",
      "Gender",
      "FIDE ID",
      "Email",
      "Contact Number",
      "Booked By",
      "Booking Status",
      "Payment Status",
      "Amount Paid",
      "Booking Date",
    ];

    const rows = filteredParticipants.map((p, index) => [
      index + 1,
      p.bookingReference || "",
      p.fullName || p.name || "",
      p.dateOfBirth ? dayjs(p.dateOfBirth).format("YYYY-MM-DD") : "",
      p.gender || "",
      p.fideId || "",
      p.email || "",
      p.contactNumber || p.phone || "",
      p.bookedBy || "",
      p.bookingStatus || "",
      p.paymentStatus || "",
      p.amountPaid || 0,
      p.bookingDate ? dayjs(p.bookingDate).format("YYYY-MM-DD") : "",
    ]);

    // Escape values that contain commas
    const escapeValue = (val) => {
      if (typeof val === "string" && (val.includes(",") || val.includes('"'))) {
        return `"${val.replace(/"/g, '""')}"`;
      }
      return val;
    };

    const csvContent = [headers, ...rows]
      .map((row) => row.map(escapeValue).join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${event?.eventName?.replace(/\s+/g, "_") || "event"}_participants_${dayjs().format("YYYY-MM-DD")}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  if (loadingEvent) {
    return (
      <div style={{ textAlign: "center", padding: 50 }}>
        <Spin size="large" />
      </div>
    );
  }

  return (
    <>
      <PageHeader
        title={`Participants: ${event?.eventName || "Event"}`}
        subtitle="Manage event participants and bookings"
        extra={
          <div style={{ display: "flex", gap: 8 }}>
            <Button
              icon={<ArrowLeftOutlined />}
              onClick={() => navigate("/organizer/my-events")}
            >
              Back to Events
            </Button>
            <Button icon={<DownloadOutlined />} onClick={handleExport}>
              Export List
            </Button>
          </div>
        }
      />

      <Card style={{ marginBottom: 24 }}>
        <Descriptions column={{ xs: 1, sm: 2, md: 3 }} bordered size="small">
          <Descriptions.Item label="Event Name">
            {event?.eventName || "N/A"}
          </Descriptions.Item>
          <Descriptions.Item label="Event Date">
            {event?.eventDates?.[0]
              ? dayjs(event.eventDates[0]).format("MMM DD, YYYY")
              : "TBD"}
          </Descriptions.Item>
          <Descriptions.Item label="Venue">
            {event?.location || "TBD"}
          </Descriptions.Item>
          <Descriptions.Item label="Entry Fee">
            ₹{(event?.entryFee || 0).toLocaleString()}
          </Descriptions.Item>
          <Descriptions.Item label="Total Registered">
            {participants.length}
            {event?.maxCapacity ? ` / ${event.maxCapacity}` : ""}
          </Descriptions.Item>
          <Descriptions.Item label="Confirmed Participants">
            {confirmedParticipants.length}
          </Descriptions.Item>
          <Descriptions.Item label="Confirmed Revenue">
            ₹{confirmedRevenue.toLocaleString()}
          </Descriptions.Item>
        </Descriptions>
      </Card>

      <Card title={`Participants (${filteredParticipants.length})`}>
        <div style={{ marginBottom: 16 }}>
          <Input
            placeholder="Search participants by name..."
            prefix={<SearchOutlined />}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ width: 300 }}
            allowClear
          />
        </div>
        <ParticipantListTable
          participants={filteredParticipants}
          loading={loadingParticipants}
        />
      </Card>
    </>
  );
};

export default EventParticipantsPage;
