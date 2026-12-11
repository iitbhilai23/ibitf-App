import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaDownload, FaEye, FaFilePdf } from 'react-icons/fa';
import { formCategories, formsData } from '../constants/formsData';
import './Forms.css';

const isSafePdfUrl = (fileUrl = '') => {
  if (typeof fileUrl !== 'string' || !fileUrl.toLowerCase().endsWith('.pdf')) {
    return false;
  }

  try {
    const decodedUrl = decodeURIComponent(fileUrl);
    if (decodedUrl.split('/').includes('..') || decodedUrl.includes('\\')) {
      return false;
    }

    const resolvedUrl = new URL(decodedUrl, window.location.origin);
    return resolvedUrl.origin === window.location.origin;
  } catch {
    return false;
  }
};

const Forms = () => {
  const [fileAvailability, setFileAvailability] = useState({});

  const activeForms = useMemo(
    () => formsData
      .filter((form) => form.isActive && isSafePdfUrl(form.fileUrl))
      .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0)),
    []
  );

  useEffect(() => {
    let isCurrent = true;

    const checkFiles = async () => {
      const checks = await Promise.all(activeForms.map(async (form) => {
        try {
          const response = await fetch(form.fileUrl, { method: 'HEAD' });
          const contentType = response.headers.get('content-type') || '';
          return [form.id, response.ok && contentType.toLowerCase().includes('application/pdf')];
        } catch {
          return [form.id, false];
        }
      }));

      if (isCurrent) {
        setFileAvailability(Object.fromEntries(checks));
      }
    };

    if (activeForms.length > 0) {
      checkFiles();
    }

    return () => {
      isCurrent = false;
    };
  }, [activeForms]);

  const visibleCategories = formCategories.filter((category) => {
    if (!category.isActive) return false;
    return category.showWhenEmpty || activeForms.some((form) => form.category === category.id);
  });

  return (
    <main className="forms-page">
      <header className="forms-hero">
        <div className="forms-container">
          <nav className="forms-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">›</span>
            <span aria-current="page">Forms</span>
          </nav>
          <h1>Forms</h1>
          <p>Access and download relevant IBITF forms and official documents from this centralized repository.</p>
        </div>
      </header>

      <div className="forms-container forms-content">
        {visibleCategories.map((category) => {
          const categoryForms = activeForms.filter((form) => form.category === category.id);

          return (
            <section className="forms-section" key={category.id} aria-labelledby={`${category.id}-forms-title`}>
              <div className="forms-section-heading">
                <h2 id={`${category.id}-forms-title`}>{category.title}</h2>
                <span>{categoryForms.length} {categoryForms.length === 1 ? 'form' : 'forms'}</span>
              </div>

              {categoryForms.length > 0 ? (
                <div className="forms-table-wrapper">
                  <table className="forms-table">
                    <caption className="sr-only">Available {category.title.toLowerCase()}</caption>
                    <thead>
                      <tr>
                        <th scope="col">S. No.</th>
                        <th scope="col">Form Name</th>
                        <th scope="col">File Type</th>
                        <th scope="col">View</th>
                        <th scope="col">Download</th>
                      </tr>
                    </thead>
                    <tbody>
                      {categoryForms.map((form, index) => {
                        const isAvailable = fileAvailability[form.id] === true;
                        const isUnavailable = fileAvailability[form.id] === false;
                        const isChecking = fileAvailability[form.id] === undefined;

                        return (
                          <tr key={form.id}>
                            <td data-label="S. No.">{index + 1}</td>
                            <td data-label="Form Name">
                              <div className="form-name">
                                <FaFilePdf className="pdf-icon" aria-hidden="true" />
                                <div>
                                  <strong>{form.title}</strong>
                                  {form.description && <span>{form.description}</span>}
                                  {isUnavailable && <span className="file-error" role="status">This file is currently unavailable.</span>}
                                </div>
                              </div>
                            </td>
                            <td data-label="File Type">{form.fileType || 'PDF'}</td>
                            <td data-label="View">
                              <a
                                className={`form-action${!isAvailable ? ' disabled' : ''}`}
                                href={form.fileUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`View ${form.title} PDF in a new tab`}
                                aria-disabled={!isAvailable}
                                tabIndex={!isAvailable ? -1 : undefined}
                                onClick={!isAvailable ? (event) => event.preventDefault() : undefined}
                              >
                                <FaEye aria-hidden="true" /> View
                              </a>
                            </td>
                            <td data-label="Download">
                              <a
                                className={`form-action secondary${!isAvailable ? ' disabled' : ''}`}
                                href={form.fileUrl}
                                download={form.fileName}
                                aria-label={`Download ${form.title} PDF`}
                                aria-disabled={!isAvailable}
                                tabIndex={!isAvailable ? -1 : undefined}
                                onClick={!isAvailable ? (event) => event.preventDefault() : undefined}
                              >
                                <FaDownload aria-hidden="true" /> Download
                              </a>
                              {isChecking && <span className="sr-only">Checking file availability</span>}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="forms-empty" role="status">
                  <FaFilePdf aria-hidden="true" />
                  <p>No forms are currently available.</p>
                </div>
              )}
            </section>
          );
        })}
      </div>
    </main>
  );
};

export default Forms;
