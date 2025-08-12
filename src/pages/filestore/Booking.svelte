<script lang="ts">
  import { onMount } from 'svelte';

  // Define types for the form data and message state
  type FormState = {
    date: string;
    time: string;
    phone: string;
    message: string;
  };

  type MessageState = {
    text: string;
    type: 'success' | 'error' | 'loading' | 'info' | null;
  };

  // State variables for form data, message, and submission status
  let formData: FormState = {
    date: '',
    time: '',
    phone: '',
    message: '',
  };
  let message: MessageState = { text: '', type: null };
  let isSubmitting = false;
  let bookingDateInput: HTMLInputElement;

  // Function to display messages to the user
  function displayMessage(text: string, type: MessageState['type']) {
    message = { text, type };
  }

  // Handles form submission
  async function handleSubmit(event: Event) {
    event.preventDefault();
    isSubmitting = true;
    displayMessage('Booking your service...', 'loading');

    // Data to be sent to our Astro API endpoint as JSON
    const submissionData = {
      date: formData.date,
      time: formData.time,
      phone: formData.phone,
      message: formData.message,
    };

    try {
      // Fetching from our local Astro API endpoint
      const response = await fetch('/api/book-service', {
        method: 'POST',
        body: JSON.stringify(submissionData),
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      });

      const data = await response.json();

      if (data.success) {
        displayMessage('Booking successful! We will confirm your appointment shortly.', 'success');
        // Reset the form after successful submission
        formData = { date: '', time: '', phone: '', message: '' };
      } else {
        console.error('API Error:', data);
        displayMessage(`There was an error processing your booking: ${data.message || 'Please try again.'}`, 'error');
      }
    } catch (error) {
      console.error('Network Error:', error);
      displayMessage('Could not connect to the booking service. Please check your internet connection and try again.', 'error');
    } finally {
      isSubmitting = false;
    }
  }

  // Sets the minimum date to today for the date input field
  onMount(() => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    if (bookingDateInput) {
      bookingDateInput.min = `${yyyy}-${mm}-${dd}`;
    }
  });

  // Reactive class for message styling based on message type
  $: messageClass = (type: MessageState['type']) => {
    switch (type) {
      case 'success':
        return 'bg-green-100 text-green-800';
      case 'error':
        return 'bg-red-100 text-red-800';
      case 'loading':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'hidden';
    }
  };
</script>

<svelte:head>
  <style>
    body {
      background-color: #f3f4f6;
    }
  </style>
</svelte:head>

<div class="min-h-screen flex items-center justify-center p-4">
  <div class="bg-white p-12 rounded-2xl shadow-2xl max-w-4xl w-full border border-gray-200">
    <h1 class="text-5xl font-extrabold text-center text-gray-900 mb-2">Book Your Service</h1>
    <p class="text-center text-gray-700 mb-12 text-lg">Schedule your car service appointment today.</p>

    <div class="p-4 mb-6 rounded-lg text-center {messageClass(message.type)}" role="alert">
      <p class="font-semibold">{message.text}</p>
    </div>

    <form on:submit|preventDefault={handleSubmit} class="space-y-8">
      <!-- Combined form sections into a single grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <!-- Date and Time Inputs -->
        <div>
          <label for="bookingDate" class="block text-gray-700 text-base font-bold mb-2">Date</label>
          <input
            bind:this={bookingDateInput}
            type="date"
            id="bookingDate"
            class="shadow-sm border rounded-xl w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
            required
            bind:value={formData.date}
          />
        </div>

        <div>
          <label for="bookingTime" class="block text-gray-700 text-base font-bold mb-2">Time</label>
          <input
            type="time"
            id="bookingTime"
            class="shadow-sm border rounded-xl w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
            required
            bind:value={formData.time}
          />
        </div>
      </div>

      <!-- Phone and Message Inputs -->
      <div>
        <label for="phone" class="block text-gray-700 text-base font-bold mb-2">Phone Number</label>
        <input
          type="tel"
          id="phone"
          placeholder="+254 7XX XXX XXX"
          class="shadow-sm border rounded-xl w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
          required
          bind:value={formData.phone}
        />
      </div>

      <div>
        <label for="message" class="block text-gray-700 text-base font-bold mb-2">Leave Your Message (Optional)</label>
        <textarea
          id="message"
          rows="5"
          placeholder="Enter any specific requests or details here..."
          class="shadow-sm border rounded-xl w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
          bind:value={formData.message}
        ></textarea>
      </div>
      
      <!-- Submit Button -->
      <div class="text-center pt-6">
        <button
          type="submit"
          class="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-16 rounded-full text-xl transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-blue-300 transform hover:scale-105 active:scale-95"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Booking...' : 'Book Now'}
        </button>
      </div>
    </form>
  </div>
</div>
