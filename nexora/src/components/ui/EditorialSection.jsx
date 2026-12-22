import React from "react"

function EditorialSection() {
    return (
        <section className="py-16 px-6 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="space-y-4">
                <h2 className="text-2xl font-bold uppercase tracking-tight">Curated <br />for purchase.</h2>
                <p className="text-gray-400 text-sm leading-relaxed font-light">
                    This is a premium storefront for the most precise, most deliberate
                    hardware ever made — selected so you can buy with confidence.
                </p>
            </div>
            <div className="aspect-video bg-zinc-900 rounded-2xl overflow-hidden group">
                <img
                    src="https://images.unsplash.com/photo-1629429408209-1f912961dbd8?auto=format&fit=crop&q=80&w=1000"
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                    alt="Curated Hardware"
                />
            </div>
        </section>
    )
}

export default EditorialSection;