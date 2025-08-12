
<script lang="ts">
  // Define the interface for the form data to ensure type safety.
  interface FormData {
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
    message: string;
  }
  // Initialize the form data with empty strings.
  let formData: FormData = {
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    message: "",
  };
  
  let successMessage: string = "";
  let errorMessage: string = "";
  let isSubmitting: boolean = false;
  
 
  async function handleSubmit(event: Event) {
    
    event.preventDefault();
    
    isSubmitting = true;
    try {
    
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      
      const result: { success: boolean; message: string } = await response.json();
    
      if (result.success) {
        successMessage = "Your message has been sent successfully!";
        errorMessage = "";
        
        formData = { firstName: "", lastName: "", email: "", phoneNumber: "", message: "" };
      } else {
        successMessage = "";
        errorMessage = "Failed to send your message. Please try again later.";
      }
    } catch (err) {
     
      successMessage = "";
      errorMessage = "Something went wrong. Please try again later.";
    }
    
    isSubmitting = false;
  }
</script>


<div class="relative bg-gradient-to-br from-blue-200 to-green-400 px-6 pb-24 pt-20 sm:pb-32 lg:px-8 lg:py-48">
  <!-- Background decoration -->
  <div class="absolute inset-0 overflow-hidden">
    <div class="absolute -top-40 -right-32 w-80 h-80 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
    <div class="absolute -bottom-40 -left-32 w-80 h-80 bg-green-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-2000"></div>
  </div>
  
  <div class="relative mx-auto max-w-xl lg:mr-0 lg:max-w-lg">
    <!-- Form header -->
    <div class="text-center lg:text-left mb-8">
      <h3 class="text-2xl font-bold text-gray-900 mb-2">Send us a message</h3>
      <p class="text-gray-600">We'll get back to you within 24 hours</p>
    </div>

  
    <form on:submit={handleSubmit} class="backdrop-blur-sm bg-white/80 rounded-2xl shadow-xl border border-white/20 p-8 space-y-6">
      <!-- Name fields row -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div class="space-y-2">
          <label for="firstName" class="block text-sm font-semibold text-gray-900">
            First name <span class="text-red-500">*</span>
          </label>
          <div class="relative">
            <input
              type="text"
              id="firstName"
              bind:value={formData.firstName}
              placeholder="Enter your first name"
              class="block w-full rounded-xl bg-white/70 px-4 py-3 text-gray-900 border border-gray-200 placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-all duration-200 hover:bg-white/90"
              required
            />
          </div>
        </div>
        
        <div class="space-y-2">
          <label for="lastName" class="block text-sm font-semibold text-gray-900">
            Last name <span class="text-red-500">*</span>
          </label>
          <div class="relative">
            <input
              type="text"
              id="lastName"
              bind:value={formData.lastName}
              placeholder="Enter your last name"
              class="block w-full rounded-xl bg-white/70 px-4 py-3 text-gray-900 border border-gray-200 placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-all duration-200 hover:bg-white/90"
              required
            />
          </div>
        </div>
      </div>

      <!-- Email field -->
      <div class="space-y-2">
        <label for="email" class="block text-sm font-semibold text-gray-900">
          Email address <span class="text-red-500">*</span>
        </label>
        <div class="relative">
          <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
            </svg>
          </div>
          <input
            type="email"
            id="email"
            bind:value={formData.email}
            placeholder="your@email.com"
            class="block w-full rounded-xl bg-white/70 pl-10 pr-4 py-3 text-gray-900 border border-gray-200 placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-all duration-200 hover:bg-white/90"
            required
          />
        </div>
      </div>

      <!-- Phone field -->
      <div class="space-y-2">
        <label for="phoneNumber" class="block text-sm font-semibold text-gray-900">
          Phone number <span class="text-red-500">*</span>
        </label>
        <div class="relative">
          <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </div>
          <input
            type="tel"
            id="phoneNumber"
            bind:value={formData.phoneNumber}
            placeholder="+254 700 000 000"
            class="block w-full rounded-xl bg-white/70 pl-10 pr-4 py-3 text-gray-900 border border-gray-200 placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-all duration-200 hover:bg-white/90"
            required
          />
        </div>
      </div>

      <!-- Message field -->
      <div class="space-y-2">
        <label for="message" class="block text-sm font-semibold text-gray-900">
          Message <span class="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          bind:value={formData.message}
          rows="5"
          placeholder="Tell us about your car detailing needs..."
          class="block w-full rounded-xl bg-white/70 px-4 py-3 text-gray-900 border border-gray-200 placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-all duration-200 hover:bg-white/90 resize-none"
          required
        ></textarea>
      </div>

      <!-- Submit button -->
      <div class="pt-4">
        <button
          type="submit"
          class="w-full bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white font-semibold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transform transition-all duration-200 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center space-x-2"
          disabled={isSubmitting}
        >
          {#if isSubmitting}
            <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>Sending message...</span>
          {:else}
            <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
            <span>Send Message</span>
          {/if}
        </button>
      </div>

      <!-- Success/Error messages -->
      {#if successMessage}
        <div class="rounded-xl bg-green-50 border border-green-200 p-4">
          <div class="flex items-center">
            <svg class="h-5 w-5 text-green-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p class="text-green-800 font-medium">{successMessage}</p>
          </div>
        </div>
      {/if}
      
      {#if errorMessage}
        <div class="rounded-xl bg-red-50 border border-red-200 p-4">
          <div class="flex items-center">
            <svg class="h-5 w-5 text-red-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p class="text-red-800 font-medium">{errorMessage}</p>
          </div>
        </div>
      {/if}
    </form>

    <!-- Contact info footer -->
    <div class="mt-8 text-center lg:text-left">
      <p class="text-sm text-gray-600">
        Or reach us directly at 
        <a href="tel:+254115845392" class="text-blue-600 hover:text-blue-700 font-medium">+254 115 845 392</a>
      </p>
    </div>
  </div>
</div>

<style>
  .animation-delay-2000 {
    animation-delay: 2s;
  }
  
  
  textarea::-webkit-scrollbar {
    width: 6px;
  }
  
  textarea::-webkit-scrollbar-track {
    background: #f1f5f9;
    border-radius: 6px;
  }
  
  textarea::-webkit-scrollbar-thumb {
    background: #cbd5e1;
    border-radius: 6px;
  }
  
  textarea::-webkit-scrollbar-thumb:hover {
    background: #94a3b8;
  }
</style>