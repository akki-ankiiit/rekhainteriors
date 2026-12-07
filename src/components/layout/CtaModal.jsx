import React, { useRef, useState } from 'react'
import { Btn, Line, U } from '../../components/ui'
import { IcoClose } from '../../components/icons'
import { useModal } from './ModalContext'
import { COUNTRY_CODES, DEFAULT_COUNTRY } from '../../data/countryCodes'
import { SITE } from '../../data/site'

const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export default function CtaModal() {
  const { open } = useModal()
  const [status, setStatus] = useState('idle')
  const [errors, setErrors] = useState({})
  const formRef = useRef(null)
  const sent = status === 'sent'

  const validate = (data) => {
    const next = {}
    if (!data.get('name')?.trim()) next.name = true
    if (!EMAIL_RE.test(data.get('email')?.trim() || '')) next.email = true
    if (!data.get('country-code')) next['country-code'] = true
    const phone = data.get('phone')?.trim()
    if (phone && !/^[0-9\s()-]{5,20}$/.test(phone)) next.phone = true
    if (!data.get('checkbox')) next.checkbox = true
    return next
  }

  // Submits only to the endpoint configured in VITE_FORM_ENDPOINT. Without one, nothing is sent and
  // the original error state is shown; success is never faked.
  const onSubmit = async (e) => {
    e.preventDefault()
    const data = new FormData(formRef.current)
    const found = validate(data)
    setErrors(found)
    if (Object.keys(found).length) {
      formRef.current.querySelector(`[name="${Object.keys(found)[0]}"]`)?.focus()
      return
    }
    if (!ENDPOINT) { setStatus('error'); return }
    setStatus('sending')
    try {
      const res = await fetch(ENDPOINT, { method: 'POST', headers: { Accept: 'application/json' }, body: data })
      setStatus(res.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }
  const invalid = (name) => (errors[name] ? { 'aria-invalid': true, style: { borderColor: 'var(--_colors---additional--error, #b3261e)' } } : {})
  return (
    <div className={`modal${open === 'cta' ? ' show' : ''}`} data-modal-cta="cta">
      <div className="modal_c">
        <div className="modal_cta lenis" data-lenis-scroll="" data-modal-container="">
          <U n={96} className="b-mob" />
          <div className="grid-c fill">
            <div className="form w-form">
              <form
                className="form_block"
                id="wf-form-Get-in-Touch"
                name="wf-form-Get-in-Touch"
                data-name="Get in Touch"
                method="get"
                ref={formRef}
                noValidate
                onSubmit={onSubmit}
                style={sent ? { display: 'none' } : undefined}
              >
                <div className="form_block_c">
                  <div className="form_block_t">
                    <U n={96} />
                    <div className="grid _8-columns">
                      <div className="form_block_title">
                        <h1 className="l1">
                          <strong>
                            Get in Touch
                          </strong>
                        </h1>
                        <U n={16} />
                        <h1 className="h1">
                          Speak Directly
                        </h1>
                      </div>
                    </div>
                    <U n={64} />
                  </div>
                  <div className="form_block_b">
                    <div className="grid _8-columns">
                      <div className="form_block_desc">
                        <p>
                          For home, office and hospitality enquiries, collaborations, or any matter related to our work — we welcome direct conversation.
                          <br />
                          <br />
                          All enquiries are handled personally and in confidence.
                        </p>
                        <U n={16} className="b-mob" />
                      </div>
                      <div className="form_block_list">
                        <div className="input">
                          <div className="input_label">
                            <label className="l1 med text-gray" htmlFor="name">
                              Full Name*
                            </label>
                          </div>
                          <input
                            className="input_field l1 mob_input w-input"
                            autoComplete="name"
                            maxLength="256"
                            name="name"
                            {...invalid('name')}
                            data-name="name"
                            placeholder=""
                            type="text"
                            id="name"
                            required
                          />
                        </div>
                        <div className="input">
                          <div className="input_label">
                            <label className="l1 med text-gray" htmlFor="email">
                              Email*
                            </label>
                          </div>
                          <input
                            className="input_field l1 mob_input w-input"
                            autoComplete="email"
                            maxLength="256"
                            name="email"
                            {...invalid('email')}
                            data-name="email"
                            placeholder=""
                            type="email"
                            id="email"
                            required
                          />
                        </div>
                        <div className="input">
                          <div className="input-list">
                            <div className="input-list_item">
                              <select
                                className="input_field code-select l1 mob_input w-select"
                                id="country-code"
                                name="country-code"
                                data-name="country-code"
                                required
                                data-select-countries=""
                                defaultValue={DEFAULT_COUNTRY}
                                {...invalid('country-code')}
                              >
                                {COUNTRY_CODES.map((c) => (
                                  <option key={c.iso} value={c.dial}>{`${c.iso} ${c.dial}`}</option>
                                ))}
                              </select>
                            </div>
                            <div className="input-list_item fill">
                              <div className="input_label">
                                <label className="l1 med text-gray" htmlFor="phone">
                                  Phone Number
                                </label>
                              </div>
                              <input
                                className="input_field l1 mob_input w-input"
                                autoComplete="phone"
                                maxLength="256"
                                name="phone"
                                {...invalid('phone')}
                                data-name="phone"
                                placeholder=""
                                type="tel"
                                id="phone"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="input">
                          <div className="input_label">
                            <label className="l1 med text-gray" htmlFor="message">
                              Message
                            </label>
                          </div>
                          <textarea
                            className="input_field area l1 mob_input w-input lenis"
                            maxLength="5000"
                            name="message"
                            data-name="message"
                            placeholder=""
                            id="message"
                            data-lenis-scroll=""
                          />
                        </div>
                        <label className="w-checkbox chackbox">
                          <div
                            className="w-checkbox-input w-checkbox-input--inputType-custom chackbox_toggle"
                          />
                          <input
                            type="checkbox"
                            name="checkbox"
                            aria-invalid={errors.checkbox || undefined}
                            id="checkbox"
                            data-name="checkbox"
                            required
                          />
                          <div className="l1-list">
                            <div className="l1 med text-gray">
                              By submitting, you agree to our
                            </div>
                            <div className="legals-cms w-dyn-list">
                              <div
                                className="legals-cms_list l7-list w-dyn-items"
                                data-comma-list=""
                                role="list"
                              >
                                <div className="legals-cms_list_item w-dyn-item" role="listitem">
                                  <div className="list">
                                    <a
                                      className="text-link w-inline-block"
                                      href="/assets/6a88381a0b931013d91f079c_PRIVACY_POLICY_PANACHE.pdf"
                                      target="_blank"
                                    >
                                      <div className="l1 med text-gray">
                                        Privacy policy
                                      </div>
                                    </a>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </label>
                        <div className="utm">
                          <input
                            className="utm_field w-input"
                            maxLength="256"
                            name="utm_source"
                            data-name="utm_source"
                            placeholder=""
                            type="text"
                            id="utm_source"
                          />
                          <input
                            className="utm_field w-input"
                            maxLength="256"
                            name="utm_medium"
                            data-name="utm_medium"
                            placeholder=""
                            type="text"
                            id="utm_medium"
                          />
                          <input
                            className="utm_field w-input"
                            maxLength="256"
                            name="utm_campaign"
                            data-name="utm_campaign"
                            placeholder=""
                            type="text"
                            id="utm_campaign"
                          />
                          <input
                            className="utm_field w-input"
                            maxLength="256"
                            name="utm_content"
                            data-name="utm_content"
                            placeholder=""
                            type="text"
                            id="utm_content"
                          />
                          <input
                            className="utm_field w-input"
                            maxLength="256"
                            name="utm_url"
                            data-name="utm_url"
                            placeholder=""
                            type="text"
                            id="utm_url"
                          />
                          <input
                            className="utm_field w-input"
                            maxLength="256"
                            name="page_url"
                            data-name="page_url"
                            placeholder=""
                            type="text"
                            id="page_url"
                          />
                        </div>
                        <U n={96} />
                        <div className="form_block_btn">
                          <div className="btn-submit" data-form-btn="" onClick={(e) => { e.preventDefault(); formRef.current?.requestSubmit() }} aria-busy={status === 'sending'}>
                            <Btn href="#" label="Submit Enquiry" icon="arrowRight" />
                          </div>
                        </div>
                      </div>
                    </div>
                    <U n={8} />
                    <U n={8} className="b-mob" />
                  </div>
                  <div className="w_bg">
                    <div className="w_bg_line b-desk">
                      <div className="w_bg_line_l-50">
                        <Line shape="lb-rt" variant="dark" />
                      </div>
                      <div className="w_bg_line_100">
                        <Line shape="t-b" variant="dark" />
                      </div>
                    </div>
                    <div className="w_bg_line b-mob">
                      <div className="w_bg_line_l-50">
                        <Line shape="t-b" variant="dark" />
                      </div>
                      <div className="w_bg_line_100" />
                    </div>
                  </div>
                </div>
                <div className="modal_close" data-modal-close="">
                  <div className="btn-close" data-magnetic-strength="">
                    <div className="btn-close_ico" data-magnetic-inner-target="">
                      <div className="ico-16 text-dark">
                        <div className="ico w-embed">
                          <IcoClose />
                        </div>
                      </div>
                    </div>
                    <a className="btn-close_link w-inline-block" href="#" />
                  </div>
                </div>
              </form>
              <div className="form_success theme_on-dark w-form-done" tabIndex="-1" role="region" style={sent ? { display: 'block' } : undefined}>
                <div className="form_success_c">
                  <div className="form_success_t">
                    <U n={128} />
                    <div className="grid _8-columns">
                      <div className="form_success_title">
                        <div className="l1 a-center text-dark">
                          Thank you
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="form_success_c">
                    <div className="grid _8-columns">
                      <div className="form_success_lead">
                        <div className="h2 a-center text-dark">
                          (We’ve received your message)
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="form_success_b">
                    <div className="grid _8-columns">
                      <div className="form_success_desc">
                        <div className="p1 a-center text-dark">
                          A member of the Rekha Interiors team will review your message and respond personally. We typically reply within one business day.
                        </div>
                      </div>
                    </div>
                    <U n={96} />
                  </div>
                  <div className="w_bg">
                    <div className="w_bg_line b-desk">
                      <div className="w_bg_line_l-50">
                        <Line shape="t-b" variant="light" wv="ec49f24a-e34c-6378-5d75-1f82bb15a414" />
                      </div>
                      <div className="w_bg_line_r-50">
                        <Line shape="t-b" variant="light" wv="ec49f24a-e34c-6378-5d75-1f82bb15a414" />
                      </div>
                      <div className="w_bg_line_c-50-v">
                        <Line shape="lb-rt" variant="light" wv="faa2e498-e647-6c77-1791-5acb983c77d8" />
                      </div>
                    </div>
                    <div className="w_bg_line b-mob">
                      <div className="w_bg_line_t-50">
                        <Line shape="l-r" variant="light" wv="dd67dcf4-ec72-a0a4-4550-18be66b1655e" />
                      </div>
                      <div className="w_bg_line_b-50">
                        <Line shape="l-r" variant="light" wv="dd67dcf4-ec72-a0a4-4550-18be66b1655e" />
                      </div>
                      <div className="w_bg_line_c-50-h">
                        <Line shape="lt-rb" variant="light" wv="94fca174-bee0-68b6-3405-902651807097" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="modal_close" data-modal-close="">
                  <div className="btn-close" data-magnetic-strength="">
                    <div className="btn-close_ico" data-magnetic-inner-target="">
                      <div className="ico-16 text-dark">
                        <div className="ico w-embed">
                          <IcoClose />
                        </div>
                      </div>
                    </div>
                    <a className="btn-close_link w-inline-block" href="#" />
                  </div>
                </div>
              </div>
              <div className="form_error w-form-fail" tabIndex="-1" role="alert" style={status === 'error' ? { display: 'block' } : undefined}>
                <div className="p1 text-light">
                  Oops!
                  <br />
                  Something went wrong while submitting the form.
                  {!ENDPOINT && <><br />Please call {SITE.phone} directly.</>}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="modal_over" data-modal-close="" data-modal-over="" />
    </div>
  )
}
