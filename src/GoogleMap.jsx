import { useState } from 'react';
import { GoogleMapIframe, GoogleMapWrapper, SpinnerWrapper, LoadingSpinner } from './Contact.styled'

const GoogleMap = () => {

 const [isLoading, setIsLoading] = useState(true);

  return (
    <GoogleMapWrapper>
      {isLoading && (
        <SpinnerWrapper role="status" aria-label="Loading map">
          <LoadingSpinner />
        </SpinnerWrapper>
      )}
      <GoogleMapIframe
        title="Business Location"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4446.014748727718!2d-88.2067213373107!3d41.88408461156655!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880effb5bb13868f%3A0x499f3f841a17ad4b!2s123%20Main%20St%2C%20West%20Chicago%2C%20IL%2060185!5e0!3m2!1sen!2sus!4v1797023684262!5m2!1sen!2sus"
        width="100%"
        height="400"
        onLoad={() => setIsLoading(false)}
        $isLoading={isLoading}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </GoogleMapWrapper>
  );
};

export default GoogleMap;
