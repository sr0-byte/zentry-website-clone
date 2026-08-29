import React from 'react';
import { Link } from 'react-router-dom';
import Button from './Button';

const ErrorPage = () => {
  return (
    <section className="flex min-h-dvh w-screen flex-col items-center justify-center bg-black px-6 text-center text-blue-50">
      <p className="font-general text-sm uppercase md:text-[10px]">lost in the realms</p>

      <h1 className="mt-5 font-zentry-regular text-7xl uppercase leading-[0.9] md:text-9xl">
        4<b>0</b>4
      </h1>

      <h2 className="mt-6 font-zentry-regular text-2xl uppercase leading-[0.9] md:text-4xl">
        This p<b>a</b>th leads n<b>o</b>where
      </h2>

      <p className="mt-4 max-w-md font-circular-web text-blue-50/60">
        The realm you're looking for has drifted beyond the boundless pillar,
        or never existed in this timeline. Let's get you back to familiar ground.
      </p>

      <Link to="/">
        <Button
          id="error-home-btn"
          title="return to nexus"
          containerClass="mt-10 cursor-pointer"
        />
      </Link>
    </section>
  );
};

export default ErrorPage;