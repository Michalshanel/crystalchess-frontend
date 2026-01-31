// src/features/organizer/pages/CreateEventPage.jsx
import { Card, Steps, message } from "antd";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import PageHeader from "../../../components/shared/PageHeader";
import EventFormSteps from "../components/EventFormSteps";
import eventService from "../../../api/services/event.service";

const CreateEventPage = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({});

  const createEventMutation = useMutation({
    mutationFn: async (data) => {
      // Extract image file from data
      const { image, ...formData } = data;

      // Transform frontend form data to backend schema
      const eventData = {
        eventName: formData.name,
        description: formData.description || "",
        eventDates: [formData.startDate, formData.endDate].filter(Boolean),
        eventStartTime: formData.startTime || "09:00",
        eventEndTime: formData.endTime || "",
        location: [formData.venue, formData.city, formData.state].filter(Boolean).join(", "),
        venueAddress: formData.venue || "",
        maxCapacity: formData.maxParticipants,
        entryFee: formData.entryFee,
        prize: formData.prizePool ? String(formData.prizePool) : "",
        isOnline: formData.isOnline || false,
      };

      // Add eventType only if selected
      if (formData.eventType) {
        eventData.eventType = formData.eventType;
      }

      // Add categories if selected
      if (formData.categories && formData.categories.length > 0) {
        eventData.categories = formData.categories;
      }

      // Add government student concession if enabled
      if (formData.govtConcessionEnabled && formData.govtConcessionType && formData.govtConcessionValue) {
        eventData.govtConcessionType = formData.govtConcessionType;
        eventData.govtConcessionValue = parseFloat(formData.govtConcessionValue);
      }

      // Create the event first
      const response = await eventService.createEvent(eventData);
      // Backend returns { success, message, data: { eventId, eventName, ... } }
      const eventId = response.data?.eventId || response.eventId;

      // Upload image if provided
      if (image && eventId) {
        try {
          await eventService.uploadEventImage(eventId, image);
        } catch (uploadError) {
          console.error("Image upload failed:", uploadError);
          // Event was created, just warn about image
          message.warning("Event created but image upload failed. You can add it later.");
        }
      }

      return response;
    },
    onSuccess: () => {
      message.success("Event created successfully!");
      navigate("/organizer/my-events");
    },
    onError: (error) => {
      message.error(error.response?.data?.message || "Failed to create event");
    },
  });

  const steps = [
    { title: "Basic Info", description: "Event details" },
    { title: "Schedule", description: "Dates & venue" },
    { title: "Registration", description: "Entry & pricing" },
    { title: "Review", description: "Confirm details" },
  ];

  const handleStepComplete = (stepData) => {
    const updatedData = { ...formData, ...stepData };
    setFormData(updatedData);

    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Final submit
      createEventMutation.mutate(updatedData);
    }
  };

  const handleBack = () => {
    setCurrentStep(currentStep - 1);
  };

  return (
    <>
      <PageHeader
        title="Create New Event"
        subtitle="Set up your chess tournament in 4 easy steps"
      />

      <Card style={{ marginBottom: 24 }}>
        <Steps current={currentStep} items={steps} />
      </Card>

      <EventFormSteps
        currentStep={currentStep}
        formData={formData}
        onStepComplete={handleStepComplete}
        onBack={handleBack}
        loading={createEventMutation.isPending}
      />
    </>
  );
};

export default CreateEventPage;
