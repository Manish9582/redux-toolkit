import React from 'react'

export const Fotter = () => {
  return (
    <footer className="bg-neutral-primary-soft mx-auto w-full max-w-screen-xl p-4 py-6 lg:py-8">
      <hr className="my-6 border-default sm:mx-auto lg:my-8" />
      <div className="sm:flex sm:items-center sm:justify-between">
        <span className="text-sm text-body sm:text-center">
          © 2026{" "}
          <a href="https://flowbite.com/" className="hover:underline">
            Redux™
          </a>
          . All Rights Reserved.
        </span>
        <div className="flex mt-4 sm:justify-center sm:mt-0">
          <p>Manish</p>
        </div>
      </div>
    </footer>

  )
}
