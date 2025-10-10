"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { PageLayout } from "@/components/shared/page-layout"
import { HeroSection } from "@/components/shared/hero-section"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { FileUp } from "lucide-react"
import * as XLSX from "xlsx"

export default function ImportPage() {
  const router = useRouter()
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<any[]>([])
  const [error, setError] = useState<string | null>(null)
  const [importing, setImporting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [text, setText] = useState<string>("")

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (!selectedFile) return

    setFile(selectedFile)
    setError(null)

    // Read the Excel file
    const reader = new FileReader()
    reader.onload = (evt) => {
      try {
        const bstr = evt.target?.result
        const wb = XLSX.read(bstr, { type: "binary" })
        const wsname = wb.SheetNames[0]
        const ws = wb.Sheets[wsname]
        const data = XLSX.utils.sheet_to_json(ws)

        // Validate the data structure
        if (data.length === 0) {
          setError("The file appears to be empty")
          return
        }

        // Check for required columns
        const requiredColumns = ["name", "relationship"]
        const firstRow = data[0] as any
        const missingColumns = requiredColumns.filter((col) => !(col in firstRow))

        if (missingColumns.length > 0) {
          setError(`Missing required columns: ${missingColumns.join(", ")}`)
          return
        }

        // Show preview (first 5 rows)
        setPreview(data.slice(0, 5))
      } catch (e) {
        setError("Failed to parse the Excel file. Please ensure it's a valid .xlsx file.")
      }
    }
    reader.readAsBinaryString(selectedFile)
  }

  const handleImport = async () => {
    if (!file && !text) return

    setImporting(true)

    try {
      // In a real app, this would send the file or text to your server
      // For the beta, we'll just simulate processing
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Show success message
      setSuccess(true)

      // In a real app, redirect to hearts page after import
      setTimeout(() => {
        router.push("/my-hearts")
      }, 2000)
    } catch (e) {
      setError("Failed to import content. Please try again.")
    } finally {
      setImporting(false)
    }
  }

  return (
    <PageLayout>
      <HeroSection
        title="Import Your Notes"
        subtitle="Already have notes or old letters? Import them to create a Heart."
      />
      <div className="container mx-auto px-4 py-16">
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>Import Content</CardTitle>
            <CardDescription>
              Paste text from your notes, emails, or documents below. We'll help you organize it into a new or existing
              Heart.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {!success ? (
              <>
                <div className="space-y-2">
                  <Label htmlFor="import-text">Paste your text here:</Label>
                  <Textarea
                    id="import-text"
                    rows={12}
                    placeholder="e.g., 'Remember that time we went to the beach and...'"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Or upload a file:</Label>
                  <div className="flex items-center justify-center w-full">
                    <Label
                      htmlFor="dropzone-file"
                      className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-bray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600"
                    >
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <FileUp className="w-8 h-8 mb-4 text-gray-500 dark:text-gray-400" />
                        <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
                          <span className="font-semibold">Click to upload</span> or drag and drop
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">TXT, DOCX, or PDF (MAX. 5MB)</p>
                      </div>
                      <input
                        id="dropzone-file"
                        type="file"
                        className="hidden"
                        onChange={handleFileChange}
                        accept=".xlsx,.xls,.txt,.docx,.pdf"
                      />
                    </Label>
                  </div>
                </div>
                {preview.length > 0 && (
                  <div className="space-y-4">
                    <h3 className="font-medium">Preview (First 5 Entries)</h3>
                    <div className="border rounded-md overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr>
                            {Object.keys(preview[0]).map((key) => (
                              <th key={key} className="px-4 py-2">
                                {key}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {preview.map((row, i) => (
                            <tr key={i}>
                              {Object.values(row).map((value: any, j) => (
                                <td key={j} className="px-4 py-2">
                                  {value}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div className="flex justify-between items-center">
                      <p className="text-sm text-gray-500">
                        {preview.length} of {preview.length} entries shown
                      </p>
                      <Button
                        onClick={handleImport}
                        disabled={importing}
                        className="bg-yellow-500 hover:bg-yellow-600 text-black"
                      >
                        {importing ? "Importing..." : "Process and Import"}
                      </Button>
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
                      <h4 className="font-medium text-blue-800 mb-2">Data Privacy Notice</h4>
                      <p className="text-sm text-blue-700">
                        Your content is securely processed and stored. We do not share this information with third
                        parties. By uploading this file or pasting text, you confirm you have permission to use this
                        information.
                      </p>
                    </div>
                  </div>
                )}
                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-md p-4 flex items-start">
                    <div className="h-5 w-5 text-red-500 mr-2 mt-0.5">⚠️</div>
                    <p className="text-red-800">{error}</p>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-8">
                <div className="h-16 w-16 text-green-500 mx-auto mb-4">✅</div>
                <h3 className="text-2xl font-medium text-green-800 mb-2">Import Successful!</h3>
                <p className="text-gray-600 mb-6">Your content has been imported successfully.</p>
                <Button
                  onClick={() => router.push("/my-hearts")}
                  className="bg-yellow-500 hover:bg-yellow-600 text-black"
                >
                  View My Hearts
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  )
}
