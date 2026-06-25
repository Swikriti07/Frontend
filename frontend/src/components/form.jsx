export default function Forms() {
  return (
    <form className="flex flex-col justify-center max-w-lg mx-auto px-4 space-y-6 m-11">
      <div>
        <label
          htmlFor="full-name-small"
          className="mb-2 text-slate-900 font-medium text-sm inline-block"
        >
          Full name small
        </label>
        <input
          type="text"
          id="full-name-small"
          placeholder="John Smith"
          className="px-2.5 py-2 text-sm text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600"
        />
      </div>

      <div>
        <label
          htmlFor="full-name-base"
          className="mb-2 text-slate-900 font-medium text-sm inline-block"
        >
          Full name base
        </label>
        <input
          type="text"
          id="full-name-base"
          placeholder="John Smith"
          className="px-3 py-2.5 text-sm text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600"
        />
      </div>

      <div>
        <label
          htmlFor="full-name-large"
          className="mb-2 text-slate-900 font-medium text-lg inline-block"
        >
          Full name large
        </label>
        <input
          type="text"
          id="full-name-large"
          placeholder="John Smith"
          className="px-3.5 py-3 text-base text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600"
        />
      </div>

      <div>
        <label
          htmlFor="full-name-xl"
          className="mb-2 text-slate-900 font-medium text-lg inline-block"
        >
          Full name xl
        </label>
        <input
          type="text"
          id="full-name-xl"
          placeholder="John Smith"
          className="px-4 py-3.5 text-base text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600"
        />
      </div>
    </form>
  );
}
