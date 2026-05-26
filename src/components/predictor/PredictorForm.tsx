'use client';

interface PredictorFormProps {
  defaultExam: string;
  defaultRank: string;
  error: string;
  onPredict: (exam: string, rank: string) => void;
}

const exams = ['JEE Main', 'JEE Advanced', 'NEET', 'CUET'];

export function PredictorForm({ defaultExam, defaultRank, error, onPredict }: PredictorFormProps) {
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const formData = new FormData(form);
        const exam = String(formData.get('exam'));
        const rank = String(formData.get('rank'));
        onPredict(exam, rank);
      }}
      className="space-y-6"
    >
      <div>
        <label htmlFor="exam" className="mb-3 block text-sm font-medium text-slate-700">
          Select exam
        </label>
        <select
          id="exam"
          name="exam"
          defaultValue={defaultExam}
          className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
        >
          {exams.map((exam) => (
            <option key={exam} value={exam}>
              {exam}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="rank" className="mb-3 block text-sm font-medium text-slate-700">
          Enter exam rank
        </label>
        <input
          id="rank"
          name="rank"
          type="number"
          defaultValue={defaultRank}
          placeholder="e.g. 1200"
          className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
        />
      </div>

      {error ? <p className="rounded-3xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p> : null}

      <button type="submit" className="button-primary w-full bg-primary-600 hover:bg-primary-700">
        Predict my college
      </button>
    </form>
  );
}
