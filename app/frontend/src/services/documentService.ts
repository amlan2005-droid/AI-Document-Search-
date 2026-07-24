import api from "./api";
export interface DocumentInsights {
    status: string;
    document_type: string;
    company_name: string;
    role: string;
    job_location: string;
    summary: string;
    actions: string[];
    important_dates: string[];
    required_skills: string[];
    eligibility: {
        year_of_passing: string;
        nationality: string;
        minimum_age: number;
        backlogs_allowed: boolean;
        streams: string[];
    };
    salary: {
        internship_stipend: string;
        ppo_package: string;
    };
    key_insights: string[];
    urgency: string;
}
export const getDocumentInsights =
    async (): Promise<DocumentInsights> => {
        const response = await api.post(
            "/document-insights"
        );

        return response.data;
    };
export const uploadPDF = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);

    const response = await api.post(
        "/upload",
        formData,
        {
            headers: {
                "Content-Type":
                    "multipart/form-data",
            },
        }
    );

    return response.data;
};



export const askQuestion = async (
    question: string
) => {
    const response = await api.post(
        "/ask",
        {
            question,
        }
    );

    return response.data;
};