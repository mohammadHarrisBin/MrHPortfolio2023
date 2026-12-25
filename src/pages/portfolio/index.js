import React from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container, Row, Col } from "react-bootstrap";
import { dataportfolio, meta } from "../../content_option";

export const Portfolio = () => {
  return (
    <HelmetProvider>
      <Container className="About-header">
        <Helmet>
          <meta charSet="utf-8" />
          <title> Portfolio | {meta.title} </title>{" "}
          <meta name="description" content={meta.description} />
        </Helmet>
        <Row className="mb-4 mt-3 pt-md-3">
          <Col lg="8">
            <h1 className="display-4 mb-4"> Portfolio </h1>{" "}
            <hr className="t_border my-4 ml-0 text-left" />
            <p className="text-muted">
              {dataportfolio.length} live projects. Each card opens the running app or site.
            </p>
          </Col>
        </Row>
        <Row className="pf_grid">
          {dataportfolio.map((data, i) => (
            <Col md="6" lg="4" key={i} className="pf_col">
              <a className="pf_card" href={data.link} target="_blank" rel="noreferrer">
                <div className="pf_thumb">
                  <img src={data.img} alt={`${data.title} preview`} loading="lazy" />
                </div>
                <div className="pf_body">
                  <h3>{data.title}</h3>
                  <p>{data.description}</p>
                  <div className="pf_foot">
                    <span className="pf_tags">
                      {(data.tags || []).map((t) => (
                        <span key={t} className="pf_tag">{t}</span>
                      ))}
                    </span>
                    <span className="pf_link">Open →</span>
                  </div>
                </div>
              </a>
            </Col>
          ))}
        </Row>
      </Container>
    </HelmetProvider>
  );
};
