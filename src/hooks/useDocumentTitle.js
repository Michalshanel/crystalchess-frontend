// src/hooks/useDocumentTitle.js
import { useEffect, useRef } from "react";
import { APP_NAME } from "@/lib/constants";

/**
 * Custom hook for managing document title
 * @param {string} title - Page title
 * @param {boolean} retainOnUnmount - Whether to retain title on component unmount (default: false)
 */
const useDocumentTitle = (title, retainOnUnmount = false) => {
  const previousTitle = useRef(document.title);

  useEffect(() => {
    // Set new title
    if (title) {
      document.title = `${title} - ${APP_NAME}`;
    } else {
      document.title = APP_NAME;
    }

    // Restore previous title on unmount (if retainOnUnmount is false)
    return () => {
      if (!retainOnUnmount) {
        document.title = previousTitle.current;
      }
    };
  }, [title, retainOnUnmount]);
};

export default useDocumentTitle;

/**
 * Usage Example:
 *
 * // Basic usage
 * const HomePage = () => {
 *   useDocumentTitle('Home');
 *   return <div>Home Page</div>;
 * };
 *
 * // Retain title on unmount
 * const EventDetailsPage = () => {
 *   useDocumentTitle('Event Details', true);
 *   return <div>Event Details</div>;
 * };
 *
 * // Dynamic title
 * const UserProfilePage = ({ userName }) => {
 *   useDocumentTitle(`${userName}'s Profile`);
 *   return <div>Profile Page</div>;
 * };
 */
